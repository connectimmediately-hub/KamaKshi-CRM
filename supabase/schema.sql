-- Run in Supabase SQL Editor. CRM users must be authenticated.
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 150),
 email text,
 whatsapp text,
 source text not null default 'Manual',
 status text not null default 'New' check (status in ('New','Contacted','Qualified','Won','Lost')),
 consent_status text not null default 'Unknown' check (consent_status in ('Unknown','Opted in','Not opted in')),
 notes text,
 created_at timestamptz not null default now()
);
create index if not exists leads_owner_created_idx on public.leads(owner_id,created_at desc);
alter table public.leads enable row level security;
drop policy if exists "Users manage their own leads" on public.leads;
create policy "Users manage their own leads" on public.leads for all to authenticated using ((select auth.uid())=owner_id) with check ((select auth.uid())=owner_id);

-- Public inquiries are quarantined in a separate table, not readable by anonymous visitors.
-- Review them in Supabase Table Editor and assign to CRM owners when appropriate.
create table if not exists public.lead_submissions (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 1 and 150),
 email text,
 whatsapp text,
 consent_status text not null default 'Not opted in' check (consent_status in ('Opted in','Not opted in')),
 source text not null default 'Website',
 created_at timestamptz not null default now()
);
alter table public.lead_submissions enable row level security;
revoke all on public.lead_submissions from anon,authenticated;
grant insert on public.lead_submissions to anon,authenticated;
drop policy if exists "Public can submit inquiries" on public.lead_submissions;
create policy "Public can submit inquiries" on public.lead_submissions for insert to anon,authenticated with check (source='Website' and consent_status in ('Opted in','Not opted in'));
-- No SELECT policies: anonymous visitors and ordinary users cannot read submissions.
-- For production, add CAPTCHA, rate limiting, abuse monitoring, and privacy/retention policies.
