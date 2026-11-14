import {redirect} from 'next/navigation';import {createClient} from '@/utils/supabase/server';import Dashboard from '@/components/Dashboard';
export default async function Page(){const sb=await createClient();const {data:{user}}=await sb.auth.getUser();if(!user)redirect('/login');return <Dashboard email={user.email||''}/>}
