-- Run AFTER the existing schema.sql. Does not replace existing CRM tables or triggers.
begin;
create table if not exists public.crm_sites (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{2,59}$'),
 title text not null check (char_length(title) between 1 and 150), tagline text not null default '',
 accent text not null default '#0f766e' check(accent ~ '^#[0-9A-Fa-f]{6}$'), font text not null default 'sans',
 blocks jsonb not null default '[]'::jsonb check(jsonb_typeof(blocks)='array' and jsonb_array_length(blocks)<=100),
 updated_at timestamptz not null default now()
);
create table if not exists public.crm_publications (
 id uuid primary key references public.crm_sites(id) on delete cascade,
 slug text not null unique, title text not null, tagline text not null, accent text not null, font text not null,
 blocks jsonb not null, published_at timestamptz not null default now()
);
create table if not exists public.crm_threads (
 id uuid primary key default gen_random_uuid(), site_id uuid not null references public.crm_sites(id) on delete cascade,
 customer_id uuid not null references auth.users(id) on delete cascade,
 customer_name text not null check(char_length(customer_name) between 1 and 150), created_at timestamptz not null default now(),
 unique(site_id,customer_id)
);
create table if not exists public.crm_messages (
 id uuid primary key default gen_random_uuid(), thread_id uuid not null references public.crm_threads(id) on delete cascade,
 sender_id uuid not null references auth.users(id) on delete cascade,
 body text not null check(char_length(body) between 1 and 4000), created_at timestamptz not null default now()
);
create table if not exists public.crm_meetings (
 id uuid primary key default gen_random_uuid(), thread_id uuid not null references public.crm_threads(id) on delete cascade,
 title text not null check(char_length(title) between 1 and 150), starts_at timestamptz not null,
 duration_minutes integer not null default 30 check(duration_minutes between 5 and 480),
 join_url text not null check(join_url ~ '^https://'), notes text not null default '',
 status text not null default 'Scheduled' check(status in ('Scheduled','Cancelled')), created_at timestamptz not null default now()
);
create index if not exists crm_messages_thread_time on public.crm_messages(thread_id,created_at);
create index if not exists crm_meetings_thread on public.crm_meetings(thread_id,starts_at);

alter table public.crm_sites enable row level security;
alter table public.crm_publications enable row level security;
alter table public.crm_threads enable row level security;
alter table public.crm_messages enable row level security;
alter table public.crm_meetings enable row level security;
revoke all on public.crm_sites,public.crm_publications,public.crm_threads,public.crm_messages,public.crm_meetings from anon,authenticated;
grant select,insert,update,delete on public.crm_sites to authenticated;
grant select on public.crm_publications to anon,authenticated;
grant select,insert on public.crm_threads,public.crm_messages to authenticated;
grant select,insert,update,delete on public.crm_meetings to authenticated;

drop policy if exists site_owner on public.crm_sites;
create policy site_owner on public.crm_sites for all to authenticated using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
drop policy if exists published_read on public.crm_publications;
create policy published_read on public.crm_publications for select to anon,authenticated using(true);

-- Definer helpers avoid recursive RLS. Callers can only inspect their own membership.
create or replace function public.crm_is_owner(p_site uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.crm_sites where id=p_site and owner_id=(select auth.uid()));
$$;
create or replace function public.crm_can_chat(p_thread uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.crm_threads t join public.crm_sites s on s.id=t.site_id where t.id=p_thread and (t.customer_id=(select auth.uid()) or s.owner_id=(select auth.uid())));
$$;
create or replace function public.crm_owns_thread(p_thread uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.crm_threads t join public.crm_sites s on s.id=t.site_id where t.id=p_thread and s.owner_id=(select auth.uid()));
$$;
revoke all on function public.crm_is_owner(uuid),public.crm_can_chat(uuid),public.crm_owns_thread(uuid) from public;
grant execute on function public.crm_is_owner(uuid),public.crm_can_chat(uuid),public.crm_owns_thread(uuid) to authenticated;

drop policy if exists thread_read on public.crm_threads;
create policy thread_read on public.crm_threads for select to authenticated using(customer_id=(select auth.uid()) or public.crm_is_owner(site_id));
drop policy if exists thread_create on public.crm_threads;
create policy thread_create on public.crm_threads for insert to authenticated with check(customer_id=(select auth.uid()) and exists(select 1 from public.crm_publications p where p.id=site_id));
drop policy if exists message_read on public.crm_messages;
create policy message_read on public.crm_messages for select to authenticated using(public.crm_can_chat(thread_id));
drop policy if exists message_send on public.crm_messages;
create policy message_send on public.crm_messages for insert to authenticated with check(sender_id=(select auth.uid()) and public.crm_can_chat(thread_id));
drop policy if exists meeting_read on public.crm_meetings;
create policy meeting_read on public.crm_meetings for select to authenticated using(public.crm_can_chat(thread_id));
drop policy if exists meeting_create on public.crm_meetings;
create policy meeting_create on public.crm_meetings for insert to authenticated with check(public.crm_owns_thread(thread_id));
drop policy if exists meeting_update on public.crm_meetings;
create policy meeting_update on public.crm_meetings for update to authenticated using(public.crm_owns_thread(thread_id)) with check(public.crm_owns_thread(thread_id));
drop policy if exists meeting_delete on public.crm_meetings;
create policy meeting_delete on public.crm_meetings for delete to authenticated using(public.crm_owns_thread(thread_id));

create or replace function public.crm_publish(p_site uuid) returns void language plpgsql security definer set search_path='' as $$
declare s public.crm_sites;
begin
 select * into s from public.crm_sites where id=p_site and owner_id=(select auth.uid());
 if not found then raise exception 'Site not found or not owned by you'; end if;
 if exists(select 1 from jsonb_array_elements(s.blocks) b where coalesce(b->>'asset','')<>'' and split_part(b->>'asset','/',1)<>s.owner_id::text) then raise exception 'You can only publish your own uploads'; end if;
 insert into public.crm_publications(id,slug,title,tagline,accent,font,blocks,published_at)
 values(s.id,s.slug,s.title,s.tagline,s.accent,s.font,s.blocks,now())
 on conflict(id) do update set slug=excluded.slug,title=excluded.title,tagline=excluded.tagline,accent=excluded.accent,font=excluded.font,blocks=excluded.blocks,published_at=excluded.published_at;
end;
$$;
create or replace function public.crm_unpublish(p_site uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 if not public.crm_is_owner(p_site) then raise exception 'Not your site'; end if;
 delete from public.crm_publications where id=p_site;
end;
$$;
revoke all on function public.crm_publish(uuid),public.crm_unpublish(uuid) from public;
grant execute on function public.crm_publish(uuid),public.crm_unpublish(uuid) to authenticated;

-- Public enquiry endpoint: owner comes ONLY from a published site, never from visitor input.
create or replace function public.crm_site_enquiry(p_site uuid,p_name text,p_email text,p_phone text,p_consent boolean)
returns void language plpgsql security definer set search_path='' as $$
declare target uuid;
begin
 if not coalesce(p_consent,false) then raise exception 'Consent is required'; end if;
 if char_length(trim(coalesce(p_name,''))) not between 1 and 150 then raise exception 'Enter your name'; end if;
 if char_length(coalesce(p_email,''))>254 or char_length(coalesce(p_phone,''))>25 then raise exception 'Contact details are too long'; end if;
 if trim(coalesce(p_email,''))='' and trim(coalesce(p_phone,''))='' then raise exception 'Enter an email or phone'; end if;
 if trim(coalesce(p_email,''))<>'' and p_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then raise exception 'Invalid email'; end if;
 if trim(coalesce(p_phone,''))<>'' and p_phone !~ '^\+?[0-9 ()-]{7,25}$' then raise exception 'Invalid phone'; end if;
 select s.owner_id into target from public.crm_sites s join public.crm_publications p on s.id=p.id where p.id=p_site;
 if target is null then raise exception 'Site is not published'; end if;
 insert into public.leads(owner_id,name,email,whatsapp,source,status,consent_status)
 values(target,trim(p_name),nullif(trim(p_email),''),nullif(trim(p_phone),''),'Website builder','New','Opted in');
end;
$$;
revoke all on function public.crm_site_enquiry(uuid,text,text,text,boolean) from public;
grant execute on function public.crm_site_enquiry(uuid,text,text,text,boolean) to anon,authenticated;

-- Private uploads. Only the owner and visitors to a published page referencing the asset can read.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('crm-media','crm-media',false,52428800,array['image/jpeg','image/png','image/webp','video/mp4','video/webm','application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','text/plain'])
on conflict(id) do nothing;
drop policy if exists crm_media_owner on storage.objects;
create policy crm_media_owner on storage.objects for all to authenticated
using(bucket_id='crm-media' and (storage.foldername(name))[1]=(select auth.uid())::text)
with check(bucket_id='crm-media' and (storage.foldername(name))[1]=(select auth.uid())::text);
drop policy if exists crm_media_published on storage.objects;
create policy crm_media_published on storage.objects for select to anon,authenticated
using(bucket_id='crm-media' and exists(select 1 from public.crm_publications p cross join lateral jsonb_array_elements(p.blocks) b where b->>'asset'=name));
commit;
