-- Run this once in the Supabase Studio SQL Editor.
-- Creates the tables backing the homepage (/) and contact page (/contact),
-- seeded with the content that currently lives in
-- app/(public)/data/homeData.ts and app/(public)/data/contactData.ts.

-- ============ home_hero ============
create table if not exists home_hero (
  id smallint primary key default 1 check (id = 1),
  hero_left_title text not null,
  hero_left_description text not null,
  hero_left_button_text text not null,
  hero_left_button_link text not null,
  hero_left_image text not null,
  hero_right_title text not null,
  hero_right_description text not null,
  hero_right_button_text text not null,
  hero_right_button_link text not null
);

alter table home_hero enable row level security;
create policy "public read" on home_hero for select using (true);
create policy "admin write" on home_hero for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into home_hero (
  id, hero_left_title, hero_left_description, hero_left_button_text, hero_left_button_link, hero_left_image,
  hero_right_title, hero_right_description, hero_right_button_text, hero_right_button_link
) values (
  1,
  'Pusat Inkubator Peradaban Pemuda Berbasis Al-Qur''an & Masjid',
  'Surau Berkah Madani Center (Surau BMC) bukan sekadar masjid atau tempat pembelajaran agama biasa, melainkan pusat inkubator pemuda berbasis Al-Qur''an, masjid, kepemimpinan, dan kewirausahaan — difasilitasi teknologi Smart Masjid 5.0 yang terintegrasi AI.',
  'Selengkapnya →',
  '/about#sejarah',
  '/history.jpg',
  'Ada Pertanyaan atau Perlu Bantuan?',
  'Silahkan hubungi kami melalui kontak yang sudah di sediakan',
  'Hubungi Kami →',
  '/contact'
)
on conflict (id) do nothing;

-- ============ home_programs (Visi Utama Kami) ============
create table if not exists home_programs (
  id smallint primary key default 1 check (id = 1),
  title text not null,
  description text not null,
  items jsonb not null default '[]'
);

alter table home_programs enable row level security;
create policy "public read" on home_programs for select using (true);
create policy "admin write" on home_programs for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into home_programs (id, title, description, items)
values (
  1,
  'Visi Utama Kami',
  'Surau BMC ingin menghadirkan model masjid yang tidak hanya menjadi tempat ibadah, tetapi menjadi pusat lahirnya SDM unggul.',
  $$[
    {"id": 1, "title": "Cinta Al-Qur'an", "desc": "Al-Qur'an jadi pusat aktivitas harian pemuda, dari tahfidz hingga kajian rutin yang membentuk ruh spiritual.", "iconName": "education"},
    {"id": 2, "title": "Cinta Masjid", "desc": "Masjid dihidupkan sebagai pusat ibadah dan peradaban, bukan sekadar tempat singgah.", "iconName": "dakwah"},
    {"id": 3, "title": "Terdidik, Terpimpin & Mandiri", "desc": "Dibina lewat pendidikan dan kepemimpinan terstruktur agar tumbuh mandiri dan berdampak bagi umat.", "iconName": "social"}
  ]$$::jsonb
)
on conflict (id) do nothing;

-- ============ home_our_programs (Program Kami) ============
create table if not exists home_our_programs (
  id smallint primary key default 1 check (id = 1),
  title text not null,
  description text not null,
  filters jsonb not null default '[]',
  items jsonb not null default '[]'
);

alter table home_our_programs enable row level security;
create policy "public read" on home_our_programs for select using (true);
create policy "admin write" on home_our_programs for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into home_our_programs (id, title, description, filters, items)
values (
  1,
  'Program Kami',
  'Program-program Surau BMC yang dijalankan melalui pilar-pilar kemakmuran organisasi (Panca Baitul).',
  $$[
    {"id": "semua", "title": "Semua Program", "desc": "Seluruh program di lingkungan Surau BMC"},
    {"id": "muamalah", "title": "Baitul Muamalah", "desc": "Kemandirian ekonomi lewat unit usaha profesional"},
    {"id": "tarbiyah", "title": "Baitul Tarbiyah", "desc": "Pusat pendidikan Qur'an dan pendidikan umum"},
    {"id": "maal", "title": "Baitulmaal", "desc": "Pengelolaan dana ZISWAF umat secara transparan"},
    {"id": "dakwah", "title": "Baituddakwah", "desc": "Syiar Islam lewat dakwah bil lisan dan bil hal"}
  ]$$::jsonb,
  $$[
    {"id": 1, "title": "Lumbung Qur'an", "category": "tarbiyah", "desc": "Pondok tahfidz untuk anak muda usia 16-25 tahun sebagai santri mukim penghafal Qur'an yang hamilul Qur'an dan jago bisnis. Saat ini sudah hadir 10 santri mukim terpilih.", "image": "/history.jpg", "link": "/program#baitul-tarbiyah"},
    {"id": 2, "title": "Rumah Qur'an Syamil Madani", "category": "tarbiyah", "desc": "Pusat pendidikan Qur'an berbasis International untuk anak usia dini dengan metode belajar yang menyenangkan dan mudah dipahami.", "image": "/history.jpg", "link": "/program#baitul-tarbiyah"},
    {"id": 3, "title": "Yatim Bahagia", "category": "tarbiyah", "desc": "Program sosial santunan bagi santri yatim penghafal Qur'an di lingkungan Baitul Tarbiyah.", "image": "/history.jpg", "link": "#"},
    {"id": 4, "title": "Majelis Berkah Bahagia", "category": "tarbiyah", "desc": "Komunitas pemberdayaan umahat (ibu-ibu muslimah) dari jamaah sekitar Baitullah, dengan kajian agama & Qur'an rutin pekanan serta program kemandirian sedekah 'Kampung Sedekah'.", "image": "/history.jpg", "link": "#"},
    {"id": 5, "title": "Kajian Mindshift", "category": "dakwah", "desc": "Kajian mingguan yang membangun mindset spiritual dan kemandirian anak muda bersama para pakar pengembangan diri hingga entrepreneur.", "image": "/history.jpg", "link": "/program#baituddakwah"},
    {"id": 6, "title": "Kajian Muslimah", "category": "dakwah", "desc": "Pembinaan khusus akhwat/muslimah muda untuk pengembangan diri di dunia kewanitaan yang bersandarkan syariat Islam, 2 kali sepekan.", "image": "/history.jpg", "link": "/program#baituddakwah"},
    {"id": 7, "title": "Dakwah Bil Lisan & Bil Hal", "category": "dakwah", "desc": "Masjid aktif menjadi pusat penyebaran Islam lewat ceramah (bil lisan) maupun aksi nyata (bil hal) untuk menyebarkan nilai-nilai Islam ke masyarakat luas.", "image": "/history.jpg", "link": "#"},
    {"id": 8, "title": "Sentra Masjid Indonesia", "category": "muamalah", "desc": "Ritel perlengkapan dan pelayanan masjid terpercaya di Indonesia sejak 2013, membawa program Masjid Peradaban 5.0 untuk memakmurkan masjid-masjid di Indonesia.", "image": "/history.jpg", "link": "#"},
    {"id": 9, "title": "Sentra Karpet", "category": "muamalah", "desc": "Anak perusahaan Berkah Madani Center sejak 2019, menyediakan dan memasang karpet rumahan, meteran, tile, hingga alas untuk kantor, hotel, dan masjid.", "image": "/history.jpg", "link": "#"},
    {"id": 10, "title": "Pengelolaan ZISWAF Umat", "category": "maal", "desc": "Mengelola dana Zakat, Infaq, Sedekah, dan Wakaf secara transparan dan profesional untuk disalurkan kepada program-program kebaikan yang tepat sasaran.", "image": "/history.jpg", "link": "#"}
  ]$$::jsonb
)
on conflict (id) do nothing;

-- ============ home_campaigns (Program Donasi) ============
create table if not exists home_campaigns (
  id smallint primary key default 1 check (id = 1),
  title text not null,
  description text not null,
  view_all_text text not null,
  view_all_link text not null,
  items jsonb not null default '[]'
);

alter table home_campaigns enable row level security;
create policy "public read" on home_campaigns for select using (true);
create policy "admin write" on home_campaigns for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into home_campaigns (id, title, description, view_all_text, view_all_link, items)
values (
  1,
  'Program Donasi',
  'Mari berdonasi untuk program-program pilihan kami.',
  'Lihat Semua Donasi',
  '/donation',
  $$[
    {
      "id": 1,
      "title": "Pembangunan Masjid & Pusat Peradaban",
      "tags": ["Pembangunan", "Masjid"],
      "description": "Mari bersama wujudkan pembangunan fasilitas pendidikan dan ibadah untuk para santri penghafal Al-Qur'an.",
      "collected": "Rp 15.500.000",
      "target": "Rp 50.000.000",
      "progress": 31,
      "image": "/history.jpg",
      "link": "/donation/pembangunan"
    },
    {
      "id": 2,
      "title": "Beasiswa Santri Mukim Qur'an",
      "tags": ["Pendidikan", "Zakat"],
      "description": "Dukungan penuh untuk biaya hidup dan pendidikan para santri mukim terpilih yang sedang menghafal Al-Qur'an di Lumbung Qur'an.",
      "collected": "Rp 8.200.000",
      "target": "Rp 20.000.000",
      "progress": 41,
      "image": "/history.jpg",
      "link": "/donation/beasiswa"
    }
  ]$$::jsonb
)
on conflict (id) do nothing;

-- ============ contact_info ============
create table if not exists contact_info (
  id smallint primary key default 1 check (id = 1),
  whatsapp_number text not null,
  instagram_username text not null,
  map_url text not null
);

alter table contact_info enable row level security;
create policy "public read" on contact_info for select using (true);
create policy "admin write" on contact_info for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into contact_info (id, whatsapp_number, instagram_username, map_url)
values (
  1,
  '6289690894741',
  'bmc.surau',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.4482632314193!2d105.28065871167331!3d-5.348344594607893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e40c52262f18d0d%3A0x313635d97c7cf64e!2sSurau%20BMC%20(Berkah%20Madani%20Center)!5e0!3m2!1sid!2sid!4v1787212010203!5m2!1sid!2sid'
)
on conflict (id) do nothing;
