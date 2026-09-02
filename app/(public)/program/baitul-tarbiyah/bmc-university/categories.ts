// File: src/app/program/baitul-tarbiyah/bmc-university/categories.ts
// 2 kategori pelatihan BMC University — tetap (tidak dikelola lewat CMS admin).
// Kelas-kelas di dalamnya sekarang dikelola lewat dashboard admin & disimpan di Supabase
// (lihat lib/bmc/queries.ts).

export const bmcCategories = [
  {
    id: "intrapreneur",
    badge: "Kelas Pelatihan",
    title: "Intrapreneur",
    description:
      "Kelas pelatihan untuk penguatan skill para intrapreneur aktif atau anak muda agar memiliki skill profesional, leadership, kreativitas, dan mental berkarya, sehingga siap memberikan kontribusi terbaik di dunia kerja, perusahaan, maupun organisasi.",
    iconName: "briefcase",
  },
  {
    id: "entrepreneur",
    badge: "Kelas Pelatihan",
    title: "Entrepreneur",
    description:
      "Program pelatihan yang berfokus pada pengoptimalan bisnis, bagi UMKM/pemula hingga anak muda yang berencana membangun usaha dan kemandirian ekonomi — mulai dari menemukan potensi dan peluang, membangun produk, pemasaran, hingga mengembangkan bisnis yang memberikan manfaat.",
    iconName: "sparkles",
  },
] as const;
