-- Run this once in the Supabase Studio SQL Editor.
-- Sets up BMC University class CMS + the public registration ("Daftar") flow.

-- ============ bmc_classes ============
create table if not exists bmc_classes (
  id text primary key,
  category text not null check (category in ('intrapreneur', 'entrepreneur')),
  title text not null,
  icon_name text not null,
  images jsonb not null default '[]',
  schedule text not null,
  location text not null,
  short_description text not null,
  description jsonb not null default '[]',
  highlights jsonb not null default '[]',
  min_infaq bigint not null default 10000 check (min_infaq > 0),
  infaq_options jsonb not null default '[10000, 25000, 50000, 100000, 200000]',
  created_at timestamptz not null default now()
);

alter table bmc_classes enable row level security;
create policy "public read" on bmc_classes for select using (true);
create policy "admin write" on bmc_classes for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into bmc_classes (id, category, title, icon_name, images, schedule, location, short_description, description, highlights)
values
(
  'desain-grafis', 'intrapreneur', 'Desain Grafis', 'sparkles',
  '["/history.jpg", "/history.jpg", "/history.jpg"]'::jsonb,
  'Kelas reguler, jadwal gelombang berikutnya info lewat WhatsApp',
  'Surau BMC, Bandar Lampung',
  'Kelas dasar hingga mahir mendesain grafis untuk kebutuhan konten, publikasi, dan branding.',
  $$["Kelas Desain Grafis membekali peserta dengan kemampuan mendesain materi visual — mulai dari poster kajian, konten media sosial, hingga kebutuhan branding unit usaha dan program Surau BMC.", "Peserta akan belajar prinsip dasar desain (layout, warna, tipografi), praktik menggunakan tools desain populer, hingga membangun portofolio karya yang bisa langsung dipakai di dunia kerja maupun organisasi."]$$::jsonb,
  '[{"iconName": "users", "text": "Untuk intrapreneur aktif & anak muda"}, {"iconName": "sparkles", "text": "Praktik langsung, bukan cuma teori"}, {"iconName": "briefcase", "text": "Siap pakai untuk kebutuhan organisasi/perusahaan"}]'::jsonb
),
(
  'digital-marketing', 'intrapreneur', 'Digital Marketing', 'globe',
  '["/history.jpg", "/history.jpg", "/history.jpg"]'::jsonb,
  'Kelas reguler, jadwal gelombang berikutnya info lewat WhatsApp',
  'Surau BMC, Bandar Lampung',
  'Strategi pemasaran digital untuk mendukung unit usaha dan program-program Surau BMC.',
  $$["Kelas Digital Marketing mengajarkan strategi pemasaran di era digital — mulai dari media sosial, konten, hingga iklan — agar peserta mampu membantu mengoptimalkan promosi unit usaha maupun program dakwah Surau BMC.", "Materi mencakup perencanaan konten, dasar-dasar iklan digital, hingga cara membaca performa kampanye supaya strategi pemasaran terus membaik dari waktu ke waktu."]$$::jsonb,
  '[{"iconName": "users", "text": "Untuk intrapreneur aktif & anak muda"}, {"iconName": "globe", "text": "Fokus media sosial & pemasaran online"}, {"iconName": "briefcase", "text": "Siap berkontribusi di dunia kerja/organisasi"}]'::jsonb
),
(
  'editing-video', 'intrapreneur', 'Editing Video', 'mic',
  '["/history.jpg", "/history.jpg", "/history.jpg"]'::jsonb,
  'Kelas reguler, jadwal gelombang berikutnya info lewat WhatsApp',
  'Surau BMC, Bandar Lampung',
  'Kelas produksi & editing video untuk konten dakwah, dokumentasi, hingga promosi program.',
  $$["Kelas Editing Video melatih peserta memproduksi dan mengedit video — dari dokumentasi kegiatan, konten dakwah, hingga materi promosi program-program Surau BMC.", "Peserta akan belajar dasar pengambilan gambar, teknik editing dengan software populer, serta storytelling visual agar pesan yang disampaikan lebih kuat dan mudah diterima audiens."]$$::jsonb,
  '[{"iconName": "users", "text": "Untuk intrapreneur aktif & anak muda"}, {"iconName": "sparkles", "text": "Belajar storytelling & teknik editing"}, {"iconName": "briefcase", "text": "Siap berkontribusi di dunia kerja/organisasi"}]'::jsonb
),
(
  'ai-bisnis', 'intrapreneur', 'AI Bisnis', 'briefcase',
  '["/history.jpg", "/history.jpg", "/history.jpg"]'::jsonb,
  'Kelas reguler, jadwal gelombang berikutnya info lewat WhatsApp',
  'Surau BMC, Bandar Lampung',
  'Memanfaatkan kecerdasan buatan (AI) untuk efisiensi kerja dan pengembangan bisnis/organisasi.',
  $$["Kelas AI Bisnis mengenalkan peserta pada berbagai tools kecerdasan buatan (AI) yang bisa dipakai untuk mempercepat pekerjaan sehari-hari, dari riset, penulisan konten, hingga otomatisasi tugas administratif.", "Sejalan dengan visi Surau BMC sebagai Smart Masjid 5.0 yang terintegrasi AI, kelas ini juga membahas bagaimana AI dapat diterapkan untuk mengembangkan unit usaha dan program-program organisasi secara lebih efisien."]$$::jsonb,
  '[{"iconName": "users", "text": "Untuk intrapreneur aktif & anak muda"}, {"iconName": "sparkles", "text": "Kenal & praktik tools AI populer"}, {"iconName": "briefcase", "text": "Terapan langsung untuk bisnis/organisasi"}]'::jsonb
),
(
  'terapispreneur', 'entrepreneur', 'Terapispreneur', 'heart',
  '["/history.jpg", "/history.jpg", "/history.jpg"]'::jsonb,
  'Kelas reguler, jadwal gelombang berikutnya info lewat WhatsApp',
  'Surau BMC, Bandar Lampung',
  'Kelas kewirausahaan di bidang jasa terapi/kesehatan — dari skill dasar hingga membangun usahanya.',
  $$["Kelas Terapispreneur ditujukan bagi anak muda maupun UMKM/pemula yang ingin membangun usaha di bidang jasa terapi dan kesehatan, sejalan dengan semangat kemandirian ekonomi yang berdampak bagi umat.", "Peserta akan diajak menemukan potensi dan peluang usaha jasa terapi, membangun layanan yang berkualitas, hingga strategi pemasaran agar usahanya dikenal dan dipercaya masyarakat."]$$::jsonb,
  '[{"iconName": "users", "text": "Untuk UMKM/pemula & anak muda"}, {"iconName": "heart", "text": "Fokus bisnis jasa terapi & kesehatan"}, {"iconName": "sparkles", "text": "Dari peluang usaha sampai pemasaran layanan"}]'::jsonb
),
(
  'siroh-saudagar', 'entrepreneur', 'Siroh Saudagar', 'book',
  '["/history.jpg", "/history.jpg", "/history.jpg"]'::jsonb,
  'Kelas reguler, jadwal gelombang berikutnya info lewat WhatsApp',
  'Surau BMC, Bandar Lampung',
  'Belajar dari kisah (siroh) para saudagar dalam sejarah Islam sebagai teladan berbisnis.',
  $$["Kelas Siroh Saudagar mengajak peserta menyelami kisah-kisah saudagar dalam sejarah Islam sebagai teladan membangun bisnis yang jujur, amanah, dan memberi manfaat luas bagi umat.", "Dari nilai-nilai perniagaan yang diajarkan lewat siroh ini, peserta diarahkan untuk menerapkannya dalam membangun usaha dan kemandirian ekonomi di masa kini — bisnis yang bukan sekadar mengejar untung, tapi juga berkah."]$$::jsonb,
  '[{"iconName": "users", "text": "Untuk UMKM/pemula & anak muda"}, {"iconName": "book", "text": "Belajar dari teladan saudagar dalam sejarah Islam"}, {"iconName": "heart", "text": "Bisnis berlandaskan nilai kejujuran & keberkahan"}]'::jsonb
)
on conflict (id) do nothing;

-- ============ bmc_university_payment_info ============
create table if not exists bmc_university_payment_info (
  id smallint primary key default 1 check (id = 1),
  qris_image text not null,
  bsi_account_number text not null,
  bsi_account_name text not null
);

alter table bmc_university_payment_info enable row level security;
create policy "public read" on bmc_university_payment_info for select using (true);
create policy "admin write" on bmc_university_payment_info for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into bmc_university_payment_info (id, qris_image, bsi_account_number, bsi_account_name)
values (1, '/history.jpg', '7123456799', 'BMC University - Surau BMC')
on conflict (id) do nothing;

-- ============ bmc_registrations (public write, admin-only read) ============
create table if not exists bmc_registrations (
  id bigint generated by default as identity primary key,
  class_id text not null,
  name text not null,
  phone text not null,
  infaq_amount bigint not null,
  reason text not null,
  payment_method text not null check (payment_method in ('qris', 'bsi')),
  proof_image_path text not null,
  sender_account_name text not null,
  status text not null default 'pending' check (status in ('pending', 'verified')),
  created_at timestamptz not null default now()
);

alter table bmc_registrations enable row level security;

create policy "public can register" on bmc_registrations for insert
  to anon, authenticated
  with check (true);

create policy "admin can read registrations" on bmc_registrations for select
  to authenticated
  using (true);

create policy "admin can update registrations" on bmc_registrations for update
  to authenticated
  using (true) with check (true);

-- ============ storage: bukti-infaq (private) ============
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bukti-infaq', 'bukti-infaq', false, 1048576, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

create policy "public can upload bukti infaq"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'bukti-infaq');

create policy "admin can read bukti infaq"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'bukti-infaq');
