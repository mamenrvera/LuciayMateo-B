-- Ejecutar en Supabase Dashboard > SQL Editor.
-- Administración restringida a usuarios con app_metadata.role = 'admin'.

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name varchar(120) not null check (length(trim(guest_name)) > 0),
  attending varchar(3) not null check (attending in ('yes', 'no')),
  companions_count smallint not null default 0 check (companions_count between 0 and 5),
  companion_names varchar(300) not null default '',
  allergies boolean not null default false,
  allergy_details varchar(500) not null default '',
  dietary_preference varchar(40) not null default 'Ninguna',
  dietary_other varchar(150) not null default '',
  dietary_needs varchar(500) not null default '',
  transport boolean not null default false,
  message varchar(1000) not null default '',
  created_at timestamptz not null default now(),
  constraint rsvps_no_companions_if_declined check (attending = 'yes' or companions_count = 0)
);

create table if not exists public.song_requests (
  id uuid primary key default gen_random_uuid(),
  guest_name varchar(120) not null check (length(trim(guest_name)) > 0),
  song_title varchar(180) not null check (length(trim(song_title)) > 0),
  artist varchar(180) not null check (length(trim(artist)) > 0),
  comment varchar(300) not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.wedding_content (
  id smallint primary key check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.rsvps enable row level security;
alter table public.song_requests enable row level security;
alter table public.wedding_content enable row level security;

drop policy if exists "Guests can submit RSVP" on public.rsvps;
create policy "Guests can submit RSVP" on public.rsvps
  for insert to anon, authenticated with check (true);
drop policy if exists "Admins can read RSVPs" on public.rsvps;
create policy "Admins can read RSVPs" on public.rsvps
  for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins can update RSVPs" on public.rsvps;
create policy "Admins can update RSVPs" on public.rsvps
  for update to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Guests can suggest songs" on public.song_requests;
create policy "Guests can suggest songs" on public.song_requests
  for insert to anon, authenticated with check (true);
drop policy if exists "Admins can read song requests" on public.song_requests;
create policy "Admins can read song requests" on public.song_requests
  for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins can delete song requests" on public.song_requests;
create policy "Admins can delete song requests" on public.song_requests
  for delete to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Wedding content is public to read" on public.wedding_content;
create policy "Wedding content is public to read" on public.wedding_content
  for select to anon, authenticated using (true);
drop policy if exists "Admins can create wedding content" on public.wedding_content;
create policy "Admins can create wedding content" on public.wedding_content
  for insert to authenticated with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins can update wedding content" on public.wedding_content;
create policy "Admins can update wedding content" on public.wedding_content
  for update to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Imágenes públicas de la invitación. El bucket limita el tamaño a 8 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('wedding-media', 'wedding-media', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 8388608,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif'];

drop policy if exists "Wedding images are public to read" on storage.objects;
create policy "Wedding images are public to read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'wedding-media');
drop policy if exists "Admins can upload wedding images" on storage.objects;
create policy "Admins can upload wedding images" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'wedding-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );
drop policy if exists "Admins can update wedding images" on storage.objects;
create policy "Admins can update wedding images" on storage.objects
  for update to authenticated using (
    bucket_id = 'wedding-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  ) with check (
    bucket_id = 'wedding-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

-- Después de crear/invitar al usuario desde Authentication > Users, asignar el rol
-- con SQL Editor usando su UUID. app_metadata no puede modificarse desde el cliente:
-- update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- where id = 'UUID-DEL-USUARIO';
