-- myOSN: jalankan sekali di Supabase > SQL Editor > New query > Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nama text not null default '',
  email text,
  peran text not null default 'siswa' check (peran in ('siswa', 'pembina')),
  created_at timestamptz not null default now()
);

create table if not exists public.course_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text not null,
  read_seconds integer not null default 0 check (read_seconds >= 0),
  best_score integer check (best_score between 0 and 100),
  passed boolean not null default false,
  passed_at timestamptz,
  attempts integer not null default 0 check (attempts >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table if not exists public.quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text not null,
  score integer not null check (score between 0 and 100),
  correct integer not null check (correct >= 0),
  total integer not null check (total > 0),
  duration_s integer not null default 0 check (duration_s >= 0),
  created_at timestamptz not null default now()
);
create index if not exists quiz_attempts_user_idx on public.quiz_attempts (user_id, created_at);

-- Profil dibuat otomatis saat akun baru mendaftar.
create or replace function public.buat_profil_baru()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, nama, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nama', ''), new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.buat_profil_baru();

-- Cek peran pembina tanpa memicu RLS berulang.
create or replace function public.is_pembina()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and peran = 'pembina');
$$;

alter table public.profiles enable row level security;
alter table public.course_progress enable row level security;
alter table public.quiz_attempts enable row level security;

drop policy if exists "profil: baca milik sendiri atau pembina" on public.profiles;
create policy "profil: baca milik sendiri atau pembina" on public.profiles
  for select using (id = auth.uid() or public.is_pembina());

drop policy if exists "progress: baca milik sendiri atau pembina" on public.course_progress;
create policy "progress: baca milik sendiri atau pembina" on public.course_progress
  for select using (user_id = auth.uid() or public.is_pembina());
drop policy if exists "progress: tambah milik sendiri" on public.course_progress;
create policy "progress: tambah milik sendiri" on public.course_progress
  for insert with check (user_id = auth.uid());
drop policy if exists "progress: ubah milik sendiri" on public.course_progress;
create policy "progress: ubah milik sendiri" on public.course_progress
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "percobaan: baca milik sendiri atau pembina" on public.quiz_attempts;
create policy "percobaan: baca milik sendiri atau pembina" on public.quiz_attempts
  for select using (user_id = auth.uid() or public.is_pembina());
drop policy if exists "percobaan: tambah milik sendiri" on public.quiz_attempts;
create policy "percobaan: tambah milik sendiri" on public.quiz_attempts
  for insert with check (user_id = auth.uid());

-- Siswa tidak boleh mengubah peran sendiri: profil hanya bisa diubah lewat dashboard Supabase.
-- Untuk menjadikan sebuah akun pembina, jalankan (ganti emailnya):
-- update public.profiles set peran = 'pembina' where email = 'email-pembina@contoh.com';

-- ============================================================
-- Profil (avatar) dan papan peringkat. Aman dijalankan ulang.
-- ============================================================

-- 'k1' sampai 'k10' untuk karakter bawaan, atau data URL foto kecil (sekitar 15 KB).
alter table public.profiles
  add column if not exists avatar text check (avatar is null or length(avatar) <= 200000);

-- Siswa hanya boleh mengubah nama dan avatar miliknya sendiri, tidak bisa menyentuh peran.
create or replace function public.ubah_profil(p_nama text, p_avatar text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    raise exception 'Belum masuk';
  end if;
  if length(trim(coalesce(p_nama, ''))) < 2 or length(trim(p_nama)) > 40 then
    raise exception 'Nama harus 2 sampai 40 karakter';
  end if;
  if p_avatar is not null
     and not (p_avatar ~ '^k([1-9]|10)$' or (p_avatar like 'data:image/%' and length(p_avatar) <= 200000)) then
    raise exception 'Avatar tidak valid';
  end if;
  update public.profiles set nama = trim(p_nama), avatar = p_avatar where id = auth.uid();
end;
$$;
revoke all on function public.ubah_profil(text, text) from public, anon;
grant execute on function public.ubah_profil(text, text) to authenticated;

-- Papan peringkat: nama, avatar, total waktu belajar, dan jumlah petak lulus setiap siswa.
-- Email dan detail lain tidak ikut. Hanya bisa dibaca pengguna yang sudah masuk.
create or replace function public.papan_peringkat()
returns table (id uuid, nama text, avatar text, detik bigint, lulus integer)
language sql stable security definer set search_path = public as $$
  select
    p.id,
    p.nama,
    p.avatar,
    (coalesce((select sum(cp.read_seconds) from public.course_progress cp where cp.user_id = p.id), 0)
      + coalesce((select sum(qa.duration_s) from public.quiz_attempts qa where qa.user_id = p.id), 0))::bigint,
    coalesce((select count(*) from public.course_progress cp where cp.user_id = p.id and cp.passed), 0)::integer
  from public.profiles p
  where p.peran = 'siswa' and auth.uid() is not null;
$$;
revoke all on function public.papan_peringkat() from public, anon;
grant execute on function public.papan_peringkat() to authenticated;
