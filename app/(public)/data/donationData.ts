// File: src/data/donationData.ts
// Data 4 kategori donasi di halaman /donation — masing-masing punya QRIS & rekening BSI.
// CATATAN: nomor rekening masih dummy/placeholder, ganti dengan nomor resmi begitu tersedia.

export const donationData = {
  header: {
    badge: "Baitulmaal",
    title: "Donasi & Sedekah",
    description:
      "Salurkan zakat, infak, sedekah, dan wakafmu untuk kepentingan umat — dikelola secara profesional dan transparan oleh Baitulmaal Surau BMC.",
  },
  categories: [
    {
      id: "sedekah",
      title: "Sedekah",
      iconName: "heart",
      description:
        "Salurkan sedekah terbaikmu untuk mendukung program-program kebaikan Surau BMC bagi jamaah dan masyarakat sekitar.",
      qrisImage: "/sedekah.jpeg",
      imagePosition: "left" as const,
      bank: {
        name: "Bank Syariah Indonesia (BSI)",
        accountNumber: "7896344441",
        accountName: "Baitulmaal Surau BMC - Sedekah",
      },
    },
    {
      id: "wakaf",
      title: "Wakaf",
      iconName: "home",
      description:
        "Wakafkan hartamu untuk pengembangan aset produktif dan fasilitas umat yang manfaatnya terus mengalir.",
      qrisImage: "/wakaf.jpeg",
      imagePosition: "right" as const,
      bank: {
        name: "Bank Syariah Indonesia (BSI)",
        accountNumber: "7896333334",
        accountName: "Baitulmaal Surau BMC - Wakaf",
      },
    },
    {
      id: "zakat",
      title: "Zakat",
      iconName: "wallet",
      description:
        "Tunaikan zakatmu lewat Surau BMC — dikelola profesional dan disalurkan tepat sasaran kepada yang berhak.",
      qrisImage: "/zakat.jpeg",
      imagePosition: "left" as const,
      bank: {
        name: "Bank Syariah Indonesia (BSI)",
        accountNumber: "7896366666",
        accountName: "Baitulmaal Surau BMC - Zakat",
      },
    },
    {
      id: "bantu-masjid",
      title: "Bantu Masjid",
      iconName: "mosque",
      description:
        "Bantu pembangunan, perawatan, dan operasional Surau BMC sebagai pusat ibadah dan peradaban umat.",
      qrisImage: "/bantu_masjid.jpeg",
      imagePosition: "right" as const,
      bank: {
        name: "Bank Syariah Indonesia (BSI)",
        accountNumber: "7178988888",
        accountName: "Surau BMC - Bantu Masjid",
      },
    },
  ],
};
