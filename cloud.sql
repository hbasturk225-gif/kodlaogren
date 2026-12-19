begin;
create table public.backups (
 owner uuid primary key references auth.users on delete cascade default auth.uid(),
 data jsonb not null check (octet_length(data::text) <= 5000000)
);
alter table public.backups enable row level security;

create table public.challenges (
 owner uuid references auth.users on delete cascade,
 day int not null,
 lang text not null check (lang in ('python','csharp')),
 primary key (owner, day, lang)
);
alter table public.challenges enable row level security;
revoke all on public.backups, public.challenges from public, anon, authenticated;
grant select, insert, update on public.backups, public.challenges to authenticated;
create policy own_backup on public.backups for all to authenticated
 using (owner = auth.uid()) with check (owner = auth.uid());
create policy own_score on public.challenges for all to authenticated
 using (owner = auth.uid()) with check (owner = auth.uid() and day = floor(extract(epoch from now()) / 86400));

create function public.daily_rank() returns int language sql stable security definer set search_path = '' as $$
 with totals as (
   select owner, count(*) n from public.challenges where day = floor(extract(epoch from now()) / 86400) group by owner
 )
 select case when exists(select 1 from totals where owner=auth.uid())
 then 1 + count(*)::int else 0 end from totals where n > (select n from totals where owner=auth.uid())
$$;
revoke all on function public.daily_rank() from public, anon;
grant execute on function public.daily_rank() to authenticated;
commit;
