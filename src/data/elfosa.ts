export const OPREC_DEPARTMENTS = [
  "Sekretaris Jendral",
  "Bendahara Umum",
  "Kaderisasi",
  "Ekspansi",
  "Tarbiyah",
  "Sosmas",
  "SoftSkill",
  "Kominfo",
  "Muanis",
] as const;

export const ORG_INFO = {
  officialName: "LDK Fokus Salam",
  shortName: "Fokus Salam",
  nickname: "Elfosa",
  campus: "UPI Kampus Purwakarta",
  foundedYear: 2014,
  tagline: "Bergerak Menebar Manfaat",
  heroCopy:
    "Ruang pembinaan spiritual, intelektual, dan aksi sosial mahasiswa muslim UPI Purwakarta.",
  instagram: "https://instagram.com/ldkfokussalam",
  instagramHandle: "@ldkfokussalam",
  whatsappNumber: "6281220262014",
  whatsappDisplay: "+62 812-2026-2014",
  email: "humas@elfosa.upi.edu",
  address: "Jl. Veteran No. 8, Nagri Kaler, Purwakarta",
  bankInfo: {
    bankName: "Bank Syariah Indonesia (BSI)",
    accountNumber: "7201 4020 26",
    accountHolder: "LDK Fokus Salam UPI Purwakarta",
  },
};

export const IMPACT_STATS = [
  { value: 59, suffix: "", label: "Pengurus Aktif", sublabel: "Periode 2026" },
  { value: 7, suffix: "", label: "Anggota DPO", sublabel: "Penasihat Strategis" },
  { value: 4, suffix: "", label: "Jenjang Kader", sublabel: "Pratama – Utama" },
  { value: 8, suffix: "+", label: "Program Utama", sublabel: "Agenda Tahunan" },
];

export const FIVE_PILLARS = [
  {
    id: "kaderisasi",
    title: "Kaderisasi & Mentoring",
    desc: "Pembinaan bertahap lewat halaqah, BASIC, NEXT, dan RISE.",
    icon: "Compass",
  },
  {
    id: "media-syiar",
    title: "Media Syiar",
    desc: "Konten tadabur, kajian RILMI, dan narasi dakwah kampus.",
    icon: "Megaphone",
  },
  {
    id: "aksi-sosial",
    title: "Aksi Sosial",
    desc: "KKD, Kampung Ramadhan, santunan yatim, dan wakaf mushaf.",
    icon: "HeartHandshake",
  },
  {
    id: "bisnis-mandiri",
    title: "Bisnis Mandiri",
    desc: "Unit usaha merchandise, kuliner kajian, dan layanan desain.",
    icon: "Store",
  },
  {
    id: "rihlah",
    title: "Rihlah Pengurus",
    desc: "Merawat ukhuwah dan ruang tumbuh bersama yang hangat.",
    icon: "Trees",
  },
];

export const FLAGSHIP_PROGRAMS = [
  {
    id: "kkd",
    title: "Kuliah Kerja Dakwah",
    category: "Aksi Sosial",
    impact: "Desa Binaan",
    summary: "Pengabdian edukasi anak, layanan sosial, dan dakwah desa.",
    highlight: "100+ Penerima",
  },
  {
    id: "kampung-ramadhan",
    title: "Kampung Ramadhan",
    category: "Syiar & Sosial",
    impact: "Bulan Suci",
    summary: "Pesantren kilat, tebar takjil, buka bersama, dan santunan.",
    highlight: "30 Hari",
  },
  {
    id: "basic",
    title: "Pelatihan BASIC",
    category: "Kaderisasi",
    impact: "Pratama → Muda",
    summary: "Gerbang pengenalan nilai keislaman dan kultur organisasi Elfosa.",
    highlight: "Pasca-MOKAKU",
  },
  {
    id: "rilmi",
    title: "Kajian RILMI",
    category: "Syiar & Intelektual",
    impact: "Real Meet",
    summary: "Diskusi akidah dasar, logika beragama, dan fikih mahasiswa.",
    highlight: "Pekanan",
  },
  {
    id: "qurani",
    title: "Pembinaan Qur'ani",
    category: "Kaderisasi",
    impact: "3 Level Kelas",
    summary: "Kelas dasar huruf, hukum tajwid, hingga tadabur ayat.",
    highlight: "Adaptif",
  },
  {
    id: "backpacker",
    title: "Backpacker Elfosa",
    category: "Rihlah & Sosial",
    impact: "Tadabur Alam",
    summary: "Jelajah alam terpadu dengan aksi edukasi dan sosial.",
    highlight: "Edukasi",
  },
  {
    id: "santunan",
    title: "Santunan Yatim",
    category: "Aksi Sosial",
    impact: "Berkala",
    summary: "Santunan rutin dan paket sekolah bagi anak yatim sekitar.",
    highlight: "Transparan",
  },
  {
    id: "wakaf-quran",
    title: "Wakaf Al-Qur'an",
    category: "Aksi Sosial",
    impact: "Pelosok Purwakarta",
    summary: "Distribusi mushaf layak baca untuk madrasah dan mushola desa.",
    highlight: "500 Mushaf",
  },
];

export const KADERISASI_JENJANG = [
  {
    step: "01",
    name: "Pratama",
    subtitle: "Peserta Oprec",
    desc: "Pengenalan kultur Elfosa dan pemetaan kelas Qur'ani.",
  },
  {
    step: "02",
    name: "Muda",
    subtitle: "Pasca-BASIC",
    desc: "Aktif di departemen, kepanitiaan, dan mutaba'ah rutin.",
  },
  {
    step: "03",
    name: "Madya",
    subtitle: "Pasca-NEXT",
    desc: "Memimpin proker dan menjadi mentor halaqah adik tingkat.",
  },
  {
    step: "04",
    name: "Utama",
    subtitle: "Pasca-RISE",
    desc: "Pemimpin strategis di BPH inti dan anggota DPO.",
  },
];

export const KADERISASI_PHASES = [
  {
    code: "BASIC",
    title: "BASIC",
    transition: "Pratama → Muda",
    duration: "2–3 Hari • Pasca-MOKAKU",
    featured: false,
    summary: "Pengenalan nilai keislaman, ukhuwah, dan dasar organisasi.",
    highlights: [
      "Visi Bergerak Menebar Manfaat",
      "Pemetaan kelas Pembinaan Qur'ani",
      "Pembentukan halaqah perdana",
    ],
    ctaLabel: "Daftar",
    ctaHref: "/daftar?type=BASIC",
  },
  {
    code: "NEXT",
    title: "NEXT",
    transition: "Muda → Madya",
    duration: "Pembinaan Lanjutan",
    featured: true,
    badge: "Penggerak Inti",
    summary: "Penguatan kepemimpinan, manajemen event, dan kesiapan mentor.",
    highlights: [
      "Manajemen kepanitiaan berbasis data",
      "Kode etik interaksi ikhwan-akhwat",
      "Pelatihan mentor & fasilitator RILMI",
    ],
    ctaLabel: "Kurikulum",
    ctaHref: "/pengkaderan",
  },
  {
    code: "RISE",
    title: "RISE",
    transition: "Madya → Utama",
    duration: "Live-in 7–10 Hari",
    featured: false,
    summary: "Pengabdian masyarakat langsung di desa terpencil Purwakarta.",
    highlights: [
      "Live-in pengabdian desa 7–10 hari",
      "Dakwah kultural & pemecahan masalah",
      "Kualifikasi BPH inti & DPO",
    ],
    ctaLabel: "Donasi",
    ctaHref: "/donasi",
  },
];

export const STRUCTURE_2026 = {
  dpo: {
    count: 7,
    title: "Dewan Perwakilan Organisasi",
    desc: "7 pengawas dan penasihat strategis penjaga visi lembaga.",
    members: [
      "Koordinator & Kaderisasi",
      "Kebijakan Strategis",
      "Tata Kelola & Kode Etik",
      "Hubungan Alumni",
      "Pengawasan Keuangan",
      "Riset & Pengembangan",
      "Syiar & Eksternal",
    ],
  },
  bph: [
    { role: "Ketua Umum", name: "Burhan Abdur Rahman", prodi: "PSTI • UPI PWK", highlight: true },
    { role: "Wakil Ketua", name: "Fauzi Rahman Hakim", prodi: "PGSD • UPI PWK", highlight: false },
    { role: "Sekretaris Umum", name: "Siti Rahmawati", prodi: "PGPAUD • UPI PWK", highlight: false },
    { role: "Bendahara Umum", name: "Nabila Putri Lestari", prodi: "PSTI • UPI PWK", highlight: false },
  ],
  departments: [
    {
      name: "Kaderisasi",
      membersCount: 12,
      focus: "Kelola 4 jenjang, fase BASIC–RISE, mentoring, dan pemetaan pengurus.",
    },
    {
      name: "Syiar & Media",
      membersCount: 12,
      focus: "Kajian RILMI, konten digital, dokumentasi, dan Tim Hadroh.",
    },
    {
      name: "Kemuslimahan",
      membersCount: 11,
      focus: "Pembinaan akhwat, kajian kemuslimahan, dan halaqah akhwat.",
    },
    {
      name: "Bisnis Mandiri",
      membersCount: 9,
      focus: "Merchandise Elfosa, kuliner kajian, dan layanan desain kreatif.",
    },
    {
      name: "Aksi Sosial",
      membersCount: 11,
      focus: "KKD, Kampung Ramadhan, Santunan Yatim, dan Wakaf Al-Qur'an.",
    },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "Tidak pernah dihakimi walau mulai belajar Qur'an dari dasar. Halaqahnya hangat dan sabar.",
    name: "Rizky Ramadhan",
    role: "Kader Muda • Sistel",
  },
  {
    quote:
      "Live-in RISE di desa terpencil mengasah empati sosial sekaligus kepemimpinan nyata.",
    name: "Nadia Azzahra Putri",
    role: "Mentor Akhwat • PGPAUD",
  },
  {
    quote:
      "Laporan donasi transparan dan tata kelola 2026 rapi, bikin alumni tenang ikut berkontribusi.",
    name: "M. Iqbal Pratama",
    role: "Alumni 2019",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Harus sudah lancar baca Al-Qur'an?",
    a: "Tidak. Kelas Pembinaan Qur'ani adaptif dari pengenalan huruf, tajwid, hingga tadabur.",
  },
  {
    q: "Bagaimana cara daftar anggota baru?",
    a: "Isi formulir di halaman Daftar, lalu tim Kaderisasi akan menghubungi via WhatsApp.",
  },
  {
    q: "Apakah mengganggu jadwal kuliah?",
    a: "Tidak. Peran 59 pengurus dipetakan merata dan mentoring menyesuaikan ritme kuliah.",
  },
  {
    q: "Bagaimana kode etik ikhwan-akhwat?",
    a: "Halaqah terpisah dan interaksi kepanitiaan dijaga profesional sesuai adab Islami.",
  },
  {
    q: "Bagaimana cara berdonasi?",
    a: "Pilih program di halaman Donasi, transfer BSI/QRIS, lalu kirim konfirmasi.",
  },
  {
    q: "Siapa yang bisa akses Mutaba'ah?",
    a: "Seluruh kader, mentor, dan pengurus aktif yang memiliki akun Email/NIM terdaftar.",
  },
];
