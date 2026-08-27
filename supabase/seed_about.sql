-- Run this once in the Supabase Studio SQL Editor.
-- Creates the 5 tables backing the /about page + seeds them with the
-- content that currently lives in app/(public)/data/aboutData.ts.

-- ============ about_vision_mission ============
create table if not exists about_vision_mission (
  id smallint primary key default 1 check (id = 1),
  header_label text not null,
  header_title text not null,
  cards jsonb not null default '[]',
  missions jsonb not null default '[]'
);

alter table about_vision_mission enable row level security;
create policy "public read" on about_vision_mission for select using (true);
create policy "admin write" on about_vision_mission for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into about_vision_mission (id, header_label, header_title, cards, missions)
values (
  1,
  '— VISI & MISI',
  'Visi dan Misi Kami',
  $$[
    {"id": 1, "title": "Cinta Masjid", "description": "Masjid dihidupkan sebagai rumah kedua — pusat ibadah, belajar, dan tumbuhnya peradaban.", "iconName": "mosque"},
    {"id": 2, "title": "Cinta Al-Qur'an", "description": "Al-Qur'an jadi pusat aktivitas harian pemuda-pemudi, dari tahfidz hingga kajian rutin.", "iconName": "book"},
    {"id": 3, "title": "Terdidik & Terpimpin", "description": "Dibina lewat jenjang pendidikan dan kepemimpinan yang terstruktur menuju generasi unggul.", "iconName": "education"}
  ]$$::jsonb,
  $$[
    "Membentuk internal Surau BMC yang kokoh dan profesional.",
    "Menyusun & mengembangkan kurikulum berbasis kompetensi, program pendidikan dan pelatihan (Diklat) yang disesuaikan dengan kebutuhan.",
    "Optimalisasi syiar kultural dan digital di internal maupun eksternal Surau.",
    "Menjadikan Surau sebagai rumah yang nyaman untuk belajar."
  ]$$::jsonb
)
on conflict (id) do nothing;

-- ============ about_six_values ============
create table if not exists about_six_values (
  id smallint primary key default 1 check (id = 1),
  header_eyebrow text not null,
  header_title text not null,
  header_description text not null,
  values jsonb not null default '[]'
);

alter table about_six_values enable row level security;
create policy "public read" on about_six_values for select using (true);
create policy "admin write" on about_six_values for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into about_six_values (id, header_eyebrow, header_title, header_description, values)
values (
  1,
  'CORE VALUE',
  'Shaleh Bermanfaat',
  'Enam nilai yang menjiwai setiap program dan keputusan di Surau BMC.',
  $$[
    {"id": 1, "title": "Spiritual Enterprise", "description": "Setiap usaha & program dijalankan sebagai ibadah, bukan sekadar mengejar untung."},
    {"id": 2, "title": "Humanism", "description": "Mengutamakan kemanusiaan dan kepedulian dalam setiap layanan kepada jamaah maupun santri."},
    {"id": 3, "title": "Agility", "description": "Sigap beradaptasi dengan perubahan zaman, termasuk teknologi dan kebutuhan umat yang terus berkembang."},
    {"id": 4, "title": "Lean Thinking, Lean Action", "description": "Berpikir efisien, bertindak cepat, dan tidak boros dalam mengelola sumber daya umat."},
    {"id": 5, "title": "Empatism", "description": "Mendengar dan memahami kebutuhan jamaah, santri, serta masyarakat sekitar sebelum bertindak."},
    {"id": 6, "title": "Humility", "description": "Tetap rendah hati dalam setiap pencapaian, karena semua kebaikan kembali kepada Allah dan umat."}
  ]$$::jsonb
)
on conflict (id) do nothing;

-- ============ about_five_pillars ============
create table if not exists about_five_pillars (
  id smallint primary key default 1 check (id = 1),
  header_label text not null,
  header_title text not null,
  header_description text not null,
  pillars jsonb not null default '[]'
);

alter table about_five_pillars enable row level security;
create policy "public read" on about_five_pillars for select using (true);
create policy "admin write" on about_five_pillars for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into about_five_pillars (id, header_label, header_title, header_description, pillars)
values (
  1,
  '— SISTEM PILAR KEMAKMURAN',
  'Lima Baitul, Satu Gerakan',
  'Surau BMC dijalankan lewat lima "Baitul" yang saling menopang — dari ibadah, pendidikan, dakwah, usaha, hingga keuangan umat. Pilih salah satu untuk melihat dashboard programnya.',
  $$[
    {
      "id": "baitullah",
      "shortName": "Baitullah",
      "iconName": "mosque",
      "title": "Titik Pusat Ibadah & Ruh Perjuangan",
      "description": "Baitullah adalah pusat kekuatan organisasi Surau BMC — bangunan ibadah sekaligus tempat lahirnya ruh perjuangan menebar manfaat bagi jamaah dan masyarakat sekitar.",
      "instagramLink": "https://www.instagram.com/bmc.surau",
      "stats": [
        {"value": "9x6 m", "label": "Ukuran Bangunan"},
        {"value": "5", "label": "Shalat Berjamaah/ Hari"},
        {"value": "6", "label": "Nilai Inti Shaleh Bermanfaat"}
      ],
      "checklist": ["Shalat Lima Waktu", "ODOJ (One Day One Juz)", "Shalat Malam / I'tikaf", "Kajian Qur'an & Ilmu Agama"],
      "address": "Jl. Tirtaria, Gg. Melati 6A, Way Kandis, Bandar Lampung"
    },
    {
      "id": "tarbiyah",
      "shortName": "Baitul Tarbiyah",
      "iconName": "book",
      "title": "Pusat Pendidikan & Pembinaan Umat",
      "description": "Menempa generasi muda penghafal Qur'an dan mencetak karakter pemimpin mandiri melalui Lumbung Qur'an dan Rumah Qur'an Syamil Madani.",
      "instagramLink": "#",
      "stats": [
        {"value": "10+", "label": "Santri Mukim"},
        {"value": "2", "label": "Program Utama"},
        {"value": "1", "label": "Majelis Ibu-ibu"}
      ],
      "checklist": ["Lumbung Qur'an", "Rumah Qur'an Syamil Madani", "Yatim Bahagia", "Majelis Berkah Bahagia"],
      "address": "Area Baitullah Surau BMC"
    },
    {
      "id": "dakwah",
      "shortName": "Baitud Dakwah",
      "iconName": "speaker",
      "title": "Syiar Islam & Aksi Nyata",
      "description": "Masjid aktif menjadi pusat penyebaran Islam. Dakwah bil lisan (ceramah) maupun bil hal (aksi nyata) untuk menyebarkan nilai-nilai Islam ke masyarakat luas.",
      "instagramLink": "#",
      "stats": [],
      "checklist": [],
      "address": "-"
    },
    {
      "id": "baitulmaal",
      "shortName": "Baitulmaal",
      "iconName": "wallet",
      "title": "Pusat Keuangan Umat",
      "description": "Mengelola dana ZISWAF secara transparan dan profesional untuk disalurkan kepada program-program kebaikan yang tepat sasaran.",
      "instagramLink": "#",
      "stats": [],
      "checklist": [],
      "address": "-"
    },
    {
      "id": "muamalah",
      "shortName": "Baitul Muamalah",
      "iconName": "store",
      "title": "Kemandirian Ekonomi Organisasi",
      "description": "Menopang organisasi melalui unit usaha profesional seperti Sentra Masjid Indonesia dan Sentra Karpet yang berfokus pada pelayanan umat.",
      "instagramLink": "#",
      "stats": [],
      "checklist": [],
      "address": "Jl. Dempo No.20 & Jl. Pelita 1 No.21"
    }
  ]$$::jsonb
)
on conflict (id) do nothing;

-- ============ about_locations ============
create table if not exists about_locations (
  id smallint primary key default 1 check (id = 1),
  header_label text not null,
  header_title text not null,
  header_description text not null,
  locations jsonb not null default '[]'
);

alter table about_locations enable row level security;
create policy "public read" on about_locations for select using (true);
create policy "admin write" on about_locations for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into about_locations (id, header_label, header_title, header_description, locations)
values (
  1,
  '— LOKASI KAMI',
  'Bandar Lampung',
  'Tiga titik yang menopang gerakan Surau BMC — dari rumah ibadah sampai unit usaha umat.',
  $$[
    {"id": 1, "title": "Baitullah – Surau BMC", "address": "Jl. Tirtaria, Gg. Melati 6A, Way Kandis, Bandar Lampung", "note": "Pusat ibadah & kegiatan santri", "iconName": "mosque"},
    {"id": 2, "title": "Baitul Muamalah - Sentra Masjid Indonesia", "address": "Jl. Dempo No. 20, Labuhan Ratu, Bandar Lampung", "note": "Perlengkapan & pelayanan masjid", "iconName": "store"},
    {"id": 3, "title": "Baitul Muamalah - Sentra Karpet", "address": "Jl. Pelita 1 No. 21, Kedaton, Bandar Lampung", "note": "Karpet meteran, tile & alas", "iconName": "leaf"}
  ]$$::jsonb
)
on conflict (id) do nothing;

-- ============ about_history ============
create table if not exists about_history (
  id smallint primary key default 1 check (id = 1),
  header_label text not null,
  header_title text not null,
  content jsonb not null default '[]',
  image_src text not null,
  image_alt text not null
);

alter table about_history enable row level security;
create policy "public read" on about_history for select using (true);
create policy "admin write" on about_history for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into about_history (id, header_label, header_title, content, image_src, image_alt)
values (
  1,
  '— TENTANG KAMI',
  'Sejarah',
  $$[
    "Surau Berkah Madani Center (Surau BMC) berawal dari sebuah inisiatif mulia yang berfokus pada gerakan dakwah dan pemberdayaan umat. Bermula dari aktivitas sederhana untuk memakmurkan masjid, gerakan ini perlahan bertumbuh dan bertransformasi menjadi sebuah pusat peradaban yang komprehensif.",
    "Kini, Surau BMC bukan sekadar tempat ibadah biasa. Dengan mengintegrasikan nilai-nilai inti 'Shaleh Bermanfaat', tempat ini telah menjadi rumah inkubator bagi para pemuda dan santri mukim Qur'an, mendidik mereka menjadi generasi yang terdidik, mandiri secara wirausaha, dan mampu memberikan dampak positif yang nyata bagi lingkungan sekitar."
  ]$$::jsonb,
  '/history.jpg',
  'Dokumentasi Sejarah Surau BMC'
)
on conflict (id) do nothing;
