create table public.mdb_founder (
 user_id uuid primary key references auth.users(id) on delete cascade,
 singleton boolean not null default true unique check(singleton),
 granted_at timestamptz not null default now()
);
create table public.mdb_private_panel (
 user_id uuid primary key references auth.users(id) on delete cascade,
 granted_at timestamptz not null default now(),
 channel text not null default 'Dev',
 store_status text not null default 'Preparazione · pagamenti disattivati'
);
alter table public.mdb_founder enable row level security;
alter table public.mdb_private_panel enable row level security;
revoke all on public.mdb_founder,public.mdb_private_panel from public, anon, authenticated;
grant select on public.mdb_founder,public.mdb_private_panel to authenticated;
create policy read_own_founder on public.mdb_founder for select to authenticated using ((select auth.uid())=user_id);
create policy read_own_panel on public.mdb_private_panel for select to authenticated using ((select auth.uid())=user_id);
