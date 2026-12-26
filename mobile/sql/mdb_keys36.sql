create table public.mdb_keys36 (
 user_id uuid primary key references auth.users(id) on delete cascade,
 secret text not null default (gen_random_uuid()::text || gen_random_uuid()::text)
);
alter table public.mdb_keys36 enable row level security;
revoke all on public.mdb_keys36 from public,anon,authenticated;
create function public.mdb_key36(owner_id uuid) returns text
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or owner_id is distinct from auth.uid() then raise exception 'account mismatch'; end if;
 insert into public.mdb_keys36(user_id) values(owner_id) on conflict do nothing;
 return (select secret from public.mdb_keys36 where user_id=owner_id);
end $$;
revoke execute on function public.mdb_key36(uuid) from public,anon;
grant execute on function public.mdb_key36(uuid) to authenticated;
