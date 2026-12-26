create table public.mdb_cloud35(
 user_id uuid primary key references auth.users(id) on delete cascade,
 revision uuid not null default gen_random_uuid(),
 modified timestamptz not null default now(),
 payload text not null check(octet_length(payload) between 1 and 12582912)
);
alter table public.mdb_cloud35 enable row level security;
revoke all on public.mdb_cloud35 from public,anon,authenticated;
grant select on public.mdb_cloud35 to authenticated;
create policy cloud35_read on public.mdb_cloud35 for select to authenticated using ((select auth.uid())=user_id);
create function public.mdb_save35(owner_id uuid,expected uuid,body text,erase boolean default false) returns uuid
language plpgsql security definer set search_path='' as $$
declare result uuid;
begin
 if auth.uid() is null or owner_id is distinct from auth.uid() then raise exception 'account mismatch'; end if;
 if erase then
  delete from public.mdb_cloud35 where user_id=owner_id and revision=expected returning revision into result;
 elsif expected is null then
  insert into public.mdb_cloud35(user_id,payload) values(owner_id,body) on conflict do nothing returning revision into result;
 else
  update public.mdb_cloud35 set payload=body,revision=gen_random_uuid(),modified=now() where user_id=owner_id and revision=expected returning revision into result;
 end if;
 if result is null then raise exception 'cloud_conflict'; end if;
 return result;
end $$;
revoke execute on function public.mdb_save35(uuid,uuid,text,boolean) from public,anon;
grant execute on function public.mdb_save35(uuid,uuid,text,boolean) to authenticated;
