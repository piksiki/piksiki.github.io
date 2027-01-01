-- Пиксики: питомцы в облаке. Вставить в SQL Editor и выполнить один раз (повторный запуск безопасен).
-- Таблица закрыта полностью. Игра ходит только через эти функции и должна знать код питомца,
-- поэтому получить список чужих питомцев нельзя.
create table if not exists public.pets (
  id  text primary key check (id ~ '^[0-9a-f]{40}$'),
  s   text not null check (octet_length(s) < 1000000),
  d   text not null check (length(d) < 40),
  h   text not null check (length(h) < 1500),
  rev uuid not null default gen_random_uuid(),
  at  timestamptz not null default now()
);
alter table public.pets enable row level security;
revoke all on table public.pets from anon, authenticated;

create or replace function public.pet_get(k text) returns json
language sql stable security definer set search_path = '' as $$
  select json_build_object('rev', p.rev, 's', p.s, 'd', p.d, 'h', p.h) from public.pets p where p.id = k;
$$;

-- То же, но если у игры уже есть версия r, само сохранение не отдаём: так трафика уходит в сотни раз меньше.
create or replace function public.pet_new(k text, r uuid default null) returns json
language sql stable security definer set search_path = '' as $$
  select case when p.rev = r then json_build_object('rev', p.rev) else json_build_object('rev', p.rev, 's', p.s, 'd', p.d, 'h', p.h) end from public.pets p where p.id = k;
$$;

-- r: версия, которую игра видела последней. Пусто: питомец новый. Ответ null: в облаке уже другая версия.
create or replace function public.pet_put(k text, s text, d text, h text, r uuid default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare n uuid;
begin
  if r is null then
    if pg_catalog.pg_database_size(pg_catalog.current_database()) > 450000000 then raise exception 'облако заполнено'; end if;
    insert into public.pets as p (id, s, d, h) values (k, pet_put.s, pet_put.d, pet_put.h) on conflict (id) do nothing returning p.rev into n;
  else
    update public.pets as p set s = pet_put.s, d = pet_put.d, h = pet_put.h, rev = pg_catalog.gen_random_uuid(), at = pg_catalog.now()
      where p.id = k and p.rev = r returning p.rev into n;
  end if;
  return n;
end $$;

create or replace function public.pet_del(k text) returns void
language sql security definer set search_path = '' as $$ delete from public.pets p where p.id = k; $$;

revoke execute on function public.pet_get(text), public.pet_new(text, uuid), public.pet_put(text, text, text, text, uuid), public.pet_del(text) from public;
grant execute on function public.pet_get(text), public.pet_new(text, uuid), public.pet_put(text, text, text, text, uuid), public.pet_del(text) to anon, authenticated;
