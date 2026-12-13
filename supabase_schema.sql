-- =========================================================
-- SYNC (싱크) — 계정 · 프로필 · 2단계 인증 · 기여자 차트
-- 2026-12-13
-- ---------------------------------------------------------
-- Supabase 대시보드 → SQL Editor 에 이 파일을 통째로 붙여 넣고 Run.
-- 여러 번 실행해도 안전하다(idempotent).
--
--   profiles                 @아이디·닉네임 (누구나 읽기 / 본인만 쓰기)
--   profile_secrets          6자리 보안 PIN 해시 (본인만 읽고 쓰기)
--   lyrics_submissions       user_id · author_handle 칸 추가
--   sync_contributor_leaderboard  승인된 가사의 '고유 곡' 수 랭킹 뷰
-- =========================================================

-- 1) 프로필 -------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle text not null,
  display_name text not null default '',
  twofa_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles drop constraint if exists profiles_handle_shape;
alter table public.profiles add constraint profiles_handle_shape
  check (handle ~ '^[a-z0-9_]{3,20}$');

-- @아이디는 대소문자 구분 없이 하나만
create unique index if not exists profiles_handle_lower_idx
  on public.profiles (lower(handle));

alter table public.profiles enable row level security;

drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles
  for select using (true);

drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- 2) 보안 PIN (2단계 인증) ----------------------------------
create table if not exists public.profile_secrets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  pin_hash text,
  twofa_method text not null default 'pin',
  updated_at timestamptz not null default now()
);

alter table public.profile_secrets drop constraint if exists profile_secrets_method;
alter table public.profile_secrets add constraint profile_secrets_method
  check (twofa_method in ('pin', 'faceid'));

alter table public.profile_secrets enable row level security;

drop policy if exists "secrets own" on public.profile_secrets;
create policy "secrets own" on public.profile_secrets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3) 기여 행에 계정 연결 칸 ---------------------------------
alter table public.lyrics_submissions
  add column if not exists user_id uuid references auth.users(id) on delete set null;
alter table public.lyrics_submissions
  add column if not exists author_handle text;

create index if not exists lyrics_submissions_user_idx
  on public.lyrics_submissions (user_id);
create index if not exists lyrics_submissions_handle_idx
  on public.lyrics_submissions (lower(author_handle));

-- 4) 기여자 차트 뷰 -----------------------------------------
--    · status = 'approved' 만
--    · 같은 곡(video_id)은 여러 번 올라와도 한 번만 센다
--    · 계정(user_id)이 있으면 계정으로, 없으면 @아이디/이름으로 묶는다
--    · 이름도 아이디도 없는 '익명' 기여는 사람을 알 수 없어 뺀다
create or replace view public.sync_contributor_leaderboard
with (security_invoker = true) as
with base as (
  select
    s.video_id,
    s.user_id,
    nullif(lower(s.author_handle), '') as author_handle,
    nullif(s.author_name, '') as author_name
  from public.lyrics_submissions s
  where s.status = 'approved'
    and not (
      coalesce(s.author_handle, '') = ''
      and coalesce(s.author_name, '') in ('', '익명')
    )
)
select
  case when b.user_id is not null then 'u:' || b.user_id::text
       else 'n:' || coalesce(b.author_handle, b.author_name) end as contributor_key,
  max(b.user_id::text)::uuid as user_id,
  max(coalesce(p.handle, b.author_handle)) as handle,
  max(coalesce(nullif(p.display_name, ''), b.author_name)) as display_name,
  count(distinct b.video_id)::int as songs
from base b
left join public.profiles p on p.id = b.user_id
group by 1;

-- 5) 권한 ---------------------------------------------------
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant select, insert, update on public.profile_secrets to authenticated;
grant select on public.sync_contributor_leaderboard to anon, authenticated;

-- 6) PostgREST 스키마 캐시 새로고침 -------------------------
notify pgrst, 'reload schema';
