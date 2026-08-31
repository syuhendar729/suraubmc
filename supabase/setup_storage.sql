-- Run this once in the Supabase Studio SQL Editor.
-- Creates a public storage bucket "uploads" used by the admin dashboard's
-- image uploader (hero image, program/campaign images, history image, etc.).

insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do nothing;

create policy "public read uploads"
  on storage.objects for select
  using (bucket_id = 'uploads');

create policy "admin upload to uploads"
  on storage.objects for insert
  with check (bucket_id = 'uploads' and auth.role() = 'authenticated');

create policy "admin update uploads"
  on storage.objects for update
  using (bucket_id = 'uploads' and auth.role() = 'authenticated');

create policy "admin delete uploads"
  on storage.objects for delete
  using (bucket_id = 'uploads' and auth.role() = 'authenticated');
