import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function calcScore(d: {
  sholatWajib: number;
  tilawahHalaman: number;
  sholatDhuha: boolean;
  qiyamulLail: boolean;
  dzikirPagiPetang: boolean;
  puasaSunnah: boolean;
  infaqSedekah: boolean;
  kajianMentoring: boolean;
}) {
  let score = Math.min(5, Math.max(0, d.sholatWajib)) * 8;
  score += d.tilawahHalaman >= 4 ? 15 : d.tilawahHalaman >= 2 ? 10 : d.tilawahHalaman >= 1 ? 6 : 0;
  if (d.sholatDhuha) score += 10;
  if (d.qiyamulLail) score += 10;
  if (d.dzikirPagiPetang) score += 8;
  if (d.puasaSunnah) score += 5;
  if (d.infaqSedekah) score += 5;
  if (d.kajianMentoring) score += 7;
  return Math.min(100, score);
}

async function main() {
  console.log("Seeding database LDK Fokus Salam 2026...");

  const passHash = await bcrypt.hash("elfosa2026", 10);

  // 1. Users (Admin, Mentor Ikhwan, Mentor Akhwat, Sample Kaders)
  const admin = await prisma.user.upsert({
    where: { email: "admin@elfosa.upi.edu" },
    update: {},
    create: {
      name: "Burhan Abdur Rahman",
      email: "admin@elfosa.upi.edu",
      nim: "2300001",
      passwordHash: passHash,
      role: "ADMIN",
      gender: "IKHWAN",
      jenjang: "UTAMA",
      prodi: "Pendidikan Sistem & Teknologi Informasi",
      department: "Badan Pengurus Harian (Ketua Umum)",
    },
  });

  const mentorIkhwan = await prisma.user.upsert({
    where: { email: "mentor.ikhwan@elfosa.upi.edu" },
    update: {},
    create: {
      name: "Ahmad Fauzan Hidayat",
      email: "mentor.ikhwan@elfosa.upi.edu",
      nim: "2300102",
      passwordHash: passHash,
      role: "MENTOR",
      gender: "IKHWAN",
      jenjang: "MADYA",
      prodi: "PGSD UPI Purwakarta",
      department: "Departemen Kaderisasi",
    },
  });

  const mentorAkhwat = await prisma.user.upsert({
    where: { email: "mentor.akhwat@elfosa.upi.edu" },
    update: {},
    create: {
      name: "Nadia Azzahra Putri",
      email: "mentor.akhwat@elfosa.upi.edu",
      nim: "2300103",
      passwordHash: passHash,
      role: "MENTOR",
      gender: "AKHWAT",
      jenjang: "MADYA",
      prodi: "PGPAUD UPI Purwakarta",
      department: "Departemen Kemuslimahan",
    },
  });

  // 2. Halaqahs (Terpisah Ikhwan & Akhwat)
  let halaqahIkhwan = await prisma.halaqah.findFirst({
    where: { name: "Halaqah Al-Fatih (Ikhwan — Tajwid & Tadabur)" },
  });
  if (!halaqahIkhwan) {
    halaqahIkhwan = await prisma.halaqah.create({
      data: {
        name: "Halaqah Al-Fatih (Ikhwan — Tajwid & Tadabur)",
        gender: "IKHWAN",
        level: "TAJWID",
        schedule: "Kamis, 16.00 WIB • Masjid Kampus UPI Purwakarta",
        mentorId: mentorIkhwan.id,
      },
    });
  }

  let halaqahAkhwat = await prisma.halaqah.findFirst({
    where: { name: "Halaqah Khadijah (Akhwat — Tahsin & Tadabur)" },
  });
  if (!halaqahAkhwat) {
    halaqahAkhwat = await prisma.halaqah.create({
      data: {
        name: "Halaqah Khadijah (Akhwat — Tahsin & Tadabur)",
        gender: "AKHWAT",
        level: "TADABUR",
        schedule: "Jumat, 15.30 WIB • Ruang Diskusi Kemuslimahan",
        mentorId: mentorAkhwat.id,
      },
    });
  }

  const kaderIkhwan = await prisma.user.upsert({
    where: { email: "kader@elfosa.upi.edu" },
    update: { halaqahId: halaqahIkhwan.id },
    create: {
      name: "Rizky Ramadhan",
      email: "kader@elfosa.upi.edu",
      nim: "2501204",
      passwordHash: passHash,
      role: "KADER",
      gender: "IKHWAN",
      jenjang: "MUDA",
      prodi: "Sistem Telekomunikasi",
      department: "Departemen Syiar & Media Syiar",
      halaqahId: halaqahIkhwan.id,
    },
  });

  const kaderAkhwat = await prisma.user.upsert({
    where: { email: "salma@elfosa.upi.edu" },
    update: { halaqahId: halaqahAkhwat.id },
    create: {
      name: "Salma Nurul Aini",
      email: "salma@elfosa.upi.edu",
      nim: "2501288",
      passwordHash: passHash,
      role: "KADER",
      gender: "AKHWAT",
      jenjang: "PRATAMA",
      prodi: "PGSD UPI Purwakarta",
      department: "Departemen Aksi Sosial",
      halaqahId: halaqahAkhwat.id,
    },
  });

  // 3. Seed 7 days Mutaba'ah logs for demo kaders
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);

    const logDataIkhwan = {
      sholatWajib: i === 2 ? 4 : 5,
      tilawahHalaman: i % 2 === 0 ? 4 : 2,
      sholatDhuha: i !== 3,
      qiyamulLail: i % 2 === 0,
      dzikirPagiPetang: true,
      puasaSunnah: i === 1 || i === 4,
      infaqSedekah: i % 3 === 0,
      kajianMentoring: i === 0 || i === 3,
    };

    await prisma.mutabaahLog.upsert({
      where: { userId_date: { userId: kaderIkhwan.id, date: dateStr } },
      update: {},
      create: {
        userId: kaderIkhwan.id,
        date: dateStr,
        ...logDataIkhwan,
        catatan: i === 0 ? "Alhamdulillah istiqomah tilawah selesai subuh." : "Terus jaga ritme di tengah tugas kuliah.",
        score: calcScore(logDataIkhwan),
      },
    });

    const logDataAkhwat = {
      sholatWajib: 5,
      tilawahHalaman: 4,
      sholatDhuha: true,
      qiyamulLail: i % 3 === 0,
      dzikirPagiPetang: i !== 4,
      puasaSunnah: i === 1,
      infaqSedekah: i % 2 === 0,
      kajianMentoring: i === 0 || i === 2,
    };

    await prisma.mutabaahLog.upsert({
      where: { userId_date: { userId: kaderAkhwat.id, date: dateStr } },
      update: {},
      create: {
        userId: kaderAkhwat.id,
        date: dateStr,
        ...logDataAkhwat,
        catatan: "Semangat murojaah tajwid sebelum halaqah Jumat.",
        score: calcScore(logDataAkhwat),
      },
    });
  }

  // 4. Mentor Notes
  const existingNote = await prisma.mentorNote.findFirst({
    where: { kaderId: kaderIkhwan.id },
  });
  if (!existingNote) {
    await prisma.mentorNote.create({
      data: {
        mentorId: mentorIkhwan.id,
        kaderId: kaderIkhwan.id,
        content:
          "MasyaAllah progres tilawah pekan ini sangat stabil, Rizky! Pekan depan kita evaluasi makhraj huruf di sesi Halaqah Al-Fatih ya. Jika jadwal kuliah padat, jaga minimal 2 halaman per hari dulu.",
      },
    });
  }

  // 5. Articles (Ruang Syiar Digital)
  const articles = [
    {
      slug: "refleksi-loyalitas-dan-keikhlasan-dari-qs-al-adiyat",
      title: "Refleksi Loyalitas & Keikhlasan Bergerak dari QS. Al-'Adiyat",
      excerpt:
        "Mengapa Allah bersumpah dengan kuda perang yang berlari terengah-engah? Sebuah tadabur hangat untuk aktivis dakwah kampus yang kadang merasa lelah.",
      category: "TADABUR",
      authorName: "Burhan Abdur Rahman",
      readingTime: "5 menit",
      featured: true,
      content: `Pernahkah kita merasa lelah saat mengurus program kerja, rapat hingga malam, sementara tugas kuliah ikut menumpuk? Di titik-titik seperti itulah surat Al-'Adiyat hadir bagai air sejuk yang mengingatkan ulang arah gerak kita.

Allah membuka surat ini dengan sumpah yang penuh energi: "Demi kuda perang yang berlari kencang terengah-engah, dan kuda yang memercikkan bunga api dengan pukulan kukunya..." (QS. Al-'Adiyat: 1-2).

Para mufasir menjelaskan bahwa gambaran kuda perang yang setia menerobos debu dan bahaya demi tuannya adalah cerminan loyalitas total. Ironisnya, pada ayat ke-6 Allah langsung menyentil sisi kemanusiaan kita: "Sungguh, manusia itu sangat ingkar (kanud) kepada Tuhannya."

Di LDK Fokus Salam, kita belajar bahwa bergerak menebar manfaat bukan soal seberapa ramai tepuk tangan yang kita dapat, bukan pula sekadar formalitas menuntaskan proposal. Ia adalah wujud syukur kita kepada Allah — membalas nikmat iman dan kesempatan belajar di kampus dengan menjadi "rumah" yang teduh bagi sesama mahasiswa.

Mari perbarui niat setiap pagi. Lelah itu wajar, istirahat itu perlu, namun jangan pernah kehilangan arah pulang kepada-Nya.`,
    },
    {
      slug: "tanya-jawab-bagaimana-memahami-keadilan-tuhan-saat-ujian-datang",
      title: "Tanya-Jawab Akidah: Bagaimana Memahami Keadilan Tuhan Saat Ujian Datang?",
      excerpt:
        "Bedah logika beragama yang sering muncul di forum RILMI: jika Allah Maha Pengasih, mengapa orang baik tetap diuji dengan kesulitan hidup?",
      category: "TANYA_JAWAB",
      authorName: "Tim Kajian RILMI Elfosa",
      readingTime: "6 menit",
      featured: true,
      content: `Pertanyaan ini adalah salah satu topik paling jujur dan kritis yang sering muncul di forum RILMI (Real Meet) LDK Fokus Salam. Dan di Elfosa, pertanyaan kritis tentang keimanan tidak pernah dihakimi — justru kita bedah bersama dengan akal sehat dan rujukan yang kokoh.

**Pertanyaan Mahasiswa:**
"Kak, kalau Allah Maha Adil dan Maha Penyayang, kenapa terkadang orang yang rajin ibadah justru diuji bertubi-tubi, sementara yang jauh dari-Nya terlihat hidup nyaman?"

**Jawaban & Bedah Ringkas:**
1. **Salah kaprah tentang definisi 'keadilan' vs 'kesenangan duniawi'.** Dalam pandangan Islam, dunia bukanlah ruang pembalasan akhir, melainkan ruang ujian (QS. Al-Mulk: 2). Ukuran kasih sayang Allah bukan seberapa sedikit masalah kita, melainkan seberapa dekat hati kita kepada-Nya di tengah masalah tersebut.
2. **Ujian sebagai instrumen kenaikan kelas.** Sebagaimana mahasiswa tidak mungkin lulus sarjana tanpa ujian skripsi, kualitas ruhiyah seseorang pun ditempa lewat kesulitan.
3. **Konsep Istidraj.** Kesenangan yang membuat seseorang makin lupa kepada Allah justru adalah peringatan halus, bukan tanda kemuliaan.

Kesimpulannya, keadilan Allah bersifat mutlak dan melampaui dimensi dunia yang sementara. Tugas kita adalah terus berikhtiar, saling menguatkan dalam komunitas yang sehat, dan menjaga husnudzon kepada-Nya.`,
    },
    {
      slug: "fikih-anak-kos-tips-menjaga-sholat-berjamaah-dan-thaharah",
      title: "Fikih Keseharian Anak Kos: Panduan Praktis Thaharah & Sholat di Tengah Jadwal Padat",
      excerpt:
        "Dari hukum air di kamar mandi kos yang kurang dari dua qullah hingga jamak sholat saat perjalanan praktikum lapangan.",
      category: "TANYA_JAWAB",
      authorName: "Departemen Syiar & Media",
      readingTime: "4 menit",
      featured: false,
      content: `Menjadi mahasiswa perantau di Purwakarta punya tantangan tersendiri dalam menjaga kualitas ibadah harian. Berikut tiga hal fikih praktis yang paling sering ditanyakan mahasiswa baru:

1. **Kesucian Air di Bak Mandi Kos:** Jika bak mandi berukuran kecil (kurang dari ±216 liter / dua qullah), pastikan tidak tercampur najis agar air tetap suci dan menyucikan. Gunakan keran mengalir untuk berwudhu jika ragu.
2. **Sholat di Sela Jadwal Kuliah Padat:** Jangan menunda hingga akhir waktu. Masjid Kampus UPI Purwakarta selalu terbuka dan hanya berjarak beberapa menit jalan kaki dari gedung perkuliahan.
3. **Menjaga Adab Pergaulan:** Tetap ramah dan kolaboratif dalam tugas kelompok, sambil menjaga batas interaksi ikhwan-akhwat secara profesional dan elegan.

Islam itu memudahkan, bukan menyulitkan. Mempelajari fikih dasar membuat ibadah kita tenang sekaligus mantap secara ilmu.`,
    },
    {
      slug: "mengapa-organisasi-dakwah-harus-jadi-rumah-yang-memanusiakan",
      title: "Mengapa Organisasi Dakwah Harus Menjadi Rumah yang Memanusiakan?",
      excerpt:
        "Catatan kultural periode 2026: membangun ikatan emosional yang sehat, pemerataan peran 59 pengurus, dan dakwah tanpa menghakimi proses hijrah.",
      category: "OPINI",
      authorName: "Departemen Kaderisasi Elfosa",
      readingTime: "5 menit",
      featured: false,
      content: `Banyak mahasiswa ragu bergabung dengan Lembaga Dakwah Kampus karena khawatir merasa "belum cukup alim" atau takut dihakimi. Di LDK Fokus Salam, kami berkomitmen mematahkan stigma tersebut.

Setiap orang memulai perjalanan hijrahnya dari titik yang berbeda. Ada yang sudah lancar tahsin sejak SMA, ada pula yang baru mulai belajar membedakan makhraj huruf saat semester pertama kuliah. Semuanya berharga, dan semuanya punya ruang bertumbuh yang sama di kelas Pembinaan Qur'ani kami.

Secara manajerial, periode 2026 juga memperkenalkan pemetaan partisipasi kepanitiaan berbasis data agar dari 59 pengurus aktif, tidak ada yang kelelahan sendirian sementara yang lain tidak mendapat ruang kontribusi. Sebab organisasi yang sehat adalah organisasi yang merawat manusianya, bukan sekadar mengejar megahnya acara.`,
    },
  ];

  for (const a of articles) {
    await prisma.article.upsert({
      where: { slug: a.slug },
      update: {},
      create: a,
    });
  }

  // 6. Resources (Pusat Unduhan)
  const resources = [
    {
      title: "Buku Panduan Kurikulum Pengkaderan 2026",
      description:
        "Dokumen lengkap 4 jenjang kader (Pratama, Muda, Madya, Utama) dan 3 fase pembinaan BASIC, NEXT, serta RISE LDK Fokus Salam.",
      category: "KURIKULUM",
      fileType: "PDF",
      fileSize: "2.4 MB",
      fileUrl: "/docs/kurikulum-pengkaderan-2026.txt",
      downloads: 184,
      isPublic: true,
    },
    {
      title: "E-Modul Dasar Tahsin & Hukum Tajwid Praktis",
      description:
        "Panduan makharijul huruf, hukum nun mati/tanwin, dan latihan bacaan untuk peserta kelas Pembinaan Qur'ani Fokussalam.",
      category: "TAJWID",
      fileType: "PDF",
      fileSize: "1.8 MB",
      fileUrl: "/docs/emodul-tajwid-elfosa.txt",
      downloads: 247,
      isPublic: true,
    },
    {
      title: "Rangkuman Materi Kajian RILMI — Akidah & Logika Beragama",
      description:
        "Kompilasi notulensi dan slide ringkas kajian Real Meet (RILMI) seri semester ganjil 2026.",
      category: "KAJIAN",
      fileType: "PDF",
      fileSize: "1.1 MB",
      fileUrl: "/docs/rangkuman-kajian-rilmi.txt",
      downloads: 132,
      isPublic: true,
    },
    {
      title: "Template Proposal & SOP Administrasi Kepanitiaan Elfosa",
      description:
        "Standar tata persuratan, kode etik interaksi ikhwan-akhwat dalam kepanitiaan, dan template LPJ LDK Fokus Salam 2026.",
      category: "ADMINISTRASI",
      fileType: "DOCX",
      fileSize: "840 KB",
      fileUrl: "/docs/sop-administrasi-elfosa.txt",
      downloads: 96,
      isPublic: true,
    },
  ];

  const existingResCount = await prisma.resource.count();
  if (existingResCount === 0) {
    await prisma.resource.createMany({ data: resources });
  }

  // 7. Donation Campaigns + Verified Donations + Transparency Distributions
  const campaigns = [
    {
      slug: "wakaf-alquran-pelosok-purwakarta",
      title: "Wakaf 500 Mushaf Al-Qur'an Pelosok Purwakarta",
      description:
        "Distribusi mushaf Al-Qur'an terjemah dan Iqra layak baca untuk madrasah diniyah serta mushola desa binaan di wilayah pelosok Purwakarta.",
      targetAmount: 35000000,
      collectedAmount: 24750000,
      category: "Wakaf Al-Qur'an",
    },
    {
      slug: "rise-live-in-pengabdian-desa-2026",
      title: "Dukungan Pengabdian Masyarakat RISE 2026 (7–10 Hari)",
      description:
        "Mendukung logistik pendidikan anak, paket sembako warga, dan program pemberdayaan selama fase puncak kaderisasi RISE di desa terpencil Purwakarta.",
      targetAmount: 25000000,
      collectedAmount: 16400000,
      category: "Pengabdian RISE",
    },
    {
      slug: "santunan-anak-yatim-dan-dhuafa-berkala",
      title: "Santunan Anak Yatim & Paket Sekolah Ceria",
      description:
        "Program kepedulian sosial berkala LDK Fokus Salam untuk membantu kebutuhan pendidikan dan santunan adik-adik yatim di sekitar kampus Purwakarta.",
      targetAmount: 15000000,
      collectedAmount: 11850000,
      category: "Aksi Sosial",
    },
    {
      slug: "kuliah-kerja-dakwah-kkd-terpadu",
      title: "Kuliah Kerja Dakwah (KKD) & Kampung Ramadhan",
      description:
        "Sinergi syiar, buka puasa bersama warga, taman baca Islami, dan renovasi ringan fasilitas ibadah masyarakat.",
      targetAmount: 30000000,
      collectedAmount: 19200000,
      category: "KKD & Syiar",
    },
  ];

  for (const c of campaigns) {
    const camp = await prisma.donationCampaign.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });

    const donCount = await prisma.donation.count({ where: { campaignId: camp.id } });
    if (donCount === 0) {
      await prisma.donation.createMany({
        data: [
          {
            campaignId: camp.id,
            donorName: "Alumni Elfosa Angkatan 2018",
            isAnonymous: false,
            amount: 1500000,
            paymentMethod: "Transfer BSI",
            note: "Semoga berkah dan lancar program dakwahnya!",
            status: "VERIFIED",
          },
          {
            campaignId: camp.id,
            donorName: "Hamba Allah",
            isAnonymous: true,
            amount: 500000,
            paymentMethod: "QRIS",
            note: "Titip doa untuk orang tua kami.",
            status: "VERIFIED",
          },
        ],
      });
    }

    const distCount = await prisma.donationDistribution.count({
      where: { campaignId: camp.id },
    });
    if (distCount === 0) {
      await prisma.donationDistribution.create({
        data: {
          campaignId: camp.id,
          title: `Penyaluran Tahap 1 — ${camp.category}`,
          amount: Math.round(camp.collectedAmount * 0.45),
          date: "2026-09-18",
          recipients: "3 Madrasah & 85 Penerima Manfaat di Kec. Sukasari, Purwakarta",
          note: "Dokumentasi serah terima lengkap tersimpan di arsip Bendahara Umum.",
        },
      });
    }
  }

  // 8. Danus Products (Bisnis Mandiri)
  const danusProducts = [
    {
      name: "Totebag Kanvas 'Bergerak Menebar Manfaat'",
      slug: "totebag-kanvas-elfosa",
      category: "MERCHANDISE",
      price: 45000,
      description:
        "Totebag kanvas tebal warna broken white dengan tipografi minimalis forest green. Muat laptop 14 inci & buku kuliah.",
      badge: "Terlaris",
      inStock: true,
      whatsappText: "Assalamualaikum Admin Danus Elfosa, saya mau pesan Totebag Kanvas 'Bergerak Menebar Manfaat'.",
    },
    {
      name: "Kaos Dakwah Minimalis Elfosa Edition 2026",
      slug: "kaos-dakwah-elfosa-2026",
      category: "MERCHANDISE",
      price: 85000,
      description:
        "Bahan Cotton Combed 24s adem dan tidak menerawang. Tersedia lengan pendek & panjang (ikhwan/akhwat friendly).",
      badge: "Pre-Order",
      inStock: true,
      whatsappText: "Assalamualaikum Admin Danus Elfosa, saya mau pesan Kaos Dakwah Minimalis Elfosa 2026.",
    },
    {
      name: "Paket Snack Kajian & Rapat (Risol Mayo + Air Mineral)",
      slug: "paket-snack-kajian-dan-rapat",
      category: "KULINER",
      price: 12000,
      description:
        "Snack box halal, fresh buatan tim Bisnis Mandiri. Cocok untuk konsumsi rapat UKM, seminar kelas, maupun kajian rutin.",
      badge: "Ready Harian",
      inStock: true,
      whatsappText: "Assalamualaikum Admin Danus Elfosa, saya mau pesan Paket Snack Kajian & Rapat.",
    },
    {
      name: "Buku Saku Dzikir Pagi Petang & Doa Mahasiswa",
      slug: "buku-saku-dzikir-elfosa",
      category: "BUKU",
      price: 18000,
      description:
        "Ukuran saku praktis dengan transliterasi jelas, terjemahan, dan panduan adab menuntut ilmu.",
      badge: "Rekomendasi",
      inStock: true,
      whatsappText: "Assalamualaikum Admin Danus Elfosa, saya mau pesan Buku Saku Dzikir Pagi Petang.",
    },
    {
      name: "Jasa Desain Poster & Dokumentasi Event Kampus",
      slug: "jasa-desain-media-syiar",
      category: "JASA",
      price: 75000,
      description:
        "Dikerjakan oleh kru kreatif Media Syiar & Bisnis Mandiri. Cocok untuk poster seminar, feeds Instagram, atau banner acara.",
      badge: "Kreatif",
      inStock: true,
      whatsappText: "Assalamualaikum Admin Danus Elfosa, saya tertarik menggunakan Jasa Desain Poster & Dokumentasi.",
    },
    {
      name: "Madu Hutan Murni Purwakarta 250ml",
      slug: "madu-hutan-purwakarta-250ml",
      category: "KULINER",
      price: 65000,
      description:
        "Madu murni pilihan mitra peternak lokal Purwakarta. Menjaga stamina mahasiswa di tengah padatnya jadwal kuliah.",
      badge: "Herbal",
      inStock: true,
      whatsappText: "Assalamualaikum Admin Danus Elfosa, saya mau pesan Madu Hutan Murni Purwakarta 250ml.",
    },
  ];

  for (const p of danusProducts) {
    await prisma.danusProduct.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // 9. Sample Registrations
  const regCount = await prisma.registration.count();
  if (regCount === 0) {
    await prisma.registration.createMany({
      data: [
        {
          type: "OPREC",
          fullName: "Muhammad Fajar Siddiq",
          nim: "2601015",
          email: "fajar.siddiq@upi.edu",
          whatsapp: "081234567890",
          prodi: "Pendidikan Sistem & Teknologi Informasi",
          angkatan: "2026",
          gender: "IKHWAN",
          motivation: "Ingin punya lingkungan pertemanan yang positif dan belajar organisasi dakwah di kampus.",
          status: "APPROVED",
        },
        {
          type: "RILMI",
          fullName: "Aisyah Humaira",
          nim: "2601142",
          email: "aisyah.h@upi.edu",
          whatsapp: "081298765432",
          prodi: "PGSD UPI Purwakarta",
          angkatan: "2026",
          gender: "AKHWAT",
          motivation: "Tertarik ikut kajian RILMI tema logika beragama dan diskusi santai mahasiswa.",
          status: "PENDING",
        },
        {
          type: "BASIC",
          fullName: "Daffa Maulana",
          nim: "2502089",
          email: "daffa.m@upi.edu",
          whatsapp: "085712349876",
          prodi: "Mekatronika & Kecerdasan Buatan",
          angkatan: "2025",
          gender: "IKHWAN",
          motivation: "Siap naik jenjang dari Pratama ke Muda lewat pelatihan BASIC 2026.",
          status: "CONTACTED",
        },
      ],
    });
  }

  console.log("Seeding selesai! Akun demo tersedia (password: elfosa2026):");
  console.log(" - Admin:  admin@elfosa.upi.edu (Burhan Abdur Rahman)");
  console.log(" - Mentor: mentor.ikhwan@elfosa.upi.edu / mentor.akhwat@elfosa.upi.edu");
  console.log(" - Kader:  kader@elfosa.upi.edu / salma@elfosa.upi.edu");
  console.log("Admin ID:", admin.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
