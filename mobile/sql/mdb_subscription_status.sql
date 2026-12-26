-- Only a trusted backend may write verified store entitlements.
create table public.mdb_subscriptions (
 user_id uuid not null references auth.users(id) on delete cascade,
 store text not null check(store in ('apple','google')),
 period text not null check(period in ('monthly','annual')),
 expires_at timestamptz not null,
 auto_renew boolean not null,
 revoked_at timestamptz,
 primary key(user_id,store)
);
alter table public.mdb_subscriptions enable row level security;
revoke all on public.mdb_subscriptions from public,anon,authenticated;
grant select on public.mdb_subscriptions to authenticated;
grant select,insert,update,delete on public.mdb_subscriptions to service_role;
create policy read_own_subscription on public.mdb_subscriptions for select to authenticated using ((select auth.uid())=user_id);
create function public.mdb_plan32() returns table(store text,period text,expires_at timestamptz,auto_renew boolean,state text)
language sql stable security invoker set search_path='' as $$
 select s.store,s.period,s.expires_at,s.auto_renew,
 case when s.revoked_at is not null then 'revoked' when s.expires_at<=now() then 'expired' else 'active' end
 from public.mdb_subscriptions s where s.user_id=(select auth.uid())
 order by (s.revoked_at is null and s.expires_at>now()) desc,s.expires_at desc
$$;
revoke execute on function public.mdb_plan32() from public,anon;
grant execute on function public.mdb_plan32() to authenticated;
