/**
 * ============================================================================
 * KONFIGURASI UTAMA UNDANGAN PERNIKAHAN DIGITAL ISLAMI
 * ============================================================================
 * Ubah seluruh data undangan melalui file ini tanpa perlu mengedit HTML/JS.
 */

const WEDDING_CONFIG = {
  // 1. METADATA & SEO
  meta: {
    title: "The Wedding of Anar & Sri",
    description: "Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami.",
    url: "https://domain-anda.com/index.html",
    ogImage: "assets/img/cover.jpeg",
    themeColor: "#5F7A61"
  },

  // 2. DATA MEMPELAI
  couple: {
    groom: {
      nickname: "Anar",
      fullName: "Anwar Syafrudin",
      childOrder: "Putra Kedua",
      fatherName: "Bapak Syafrudin",
      motherName: "Ibu Halimah Hamzah",
      photo: "assets/img/pria.jpeg"
    },
    bride: {
      nickname: "Sri",
      fullName: "Sri Wulandari",
      childOrder: "Putri Kedua",
      fatherName: "Bapak Alm. Abdullah",
      motherName: "Ibu Sari Banu",
      photo: "assets/img/wanita.jpeg"
    }
  },

  // 3. DATA ACARA & HITUNG MUNDUR
  events: {
    // Format ISO untuk Countdown & Status Acara: YYYY-MM-DDTHH:mm:ss+08:00 (WITA - Pulau Ende)
    countdownTarget: "2026-12-16T09:00:00+08:00",
    // Perkiraan acara selesai (untuk pesan setelah acara usai)
    eventEndTarget: "2026-12-16T17:00:00+08:00",
    displayDateText: "Rabu, 16 Desember 2026",
    hijriDateText: "10 Rajab 1448 H",

    akad: {
      title: "Akad Nikah",
      dayDate: "Rabu, 16 Desember 2026",
      time: "09.00 WITA – Selesai",
      venueName: "Kediaman Mempelai",
      address: "Dsn Puutara II, RT 003 RW 002, Desa Puutara, Pulau Ende",
      mapsUrl: "https://maps.app.goo.gl/3qP9Woj8zT9nffmx7",
      calendarTitle: "Akad Nikah Anar & Sri",
      calendarStart: "20261216T090000",
      calendarEnd: "20261216T110000"
    },
    resepsi: {
      title: "Resepsi Pernikahan",
      dayDate: "Rabu, 16 Desember 2026",
      time: "11.00 WITA – Selesai",
      venueName: "Kediaman Mempelai",
      address: "Dsn Puutara II, RT 003 RW 002, Desa Puutara, Pulau Ende",
      mapsUrl: "https://maps.app.goo.gl/3qP9Woj8zT9nffmx7",
      calendarTitle: "Resepsi Pernikahan Anar & Sri",
      calendarStart: "20261216T110000",
      calendarEnd: "20261216T160000"
    }
  },

  // 4. SAMPUL & TEKS PEMBUKA
  hero: {
    coverImage: "assets/img/cover.jpeg",
    romanticQuote: "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya.”",
    closingPrayer: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai."
  },

  // 5. KISAH CINTA (LOVE STORY TIMELINE)
  loveStory: [
    {
      phase: "Pertama Bertemu",
      date: "Oktober 2023",
      icon: "bi-stars",
      title: "Awal Pertemuan di Kajian Pemuda",
      description: "Takdir mempertemukan kami secara tidak sengaja dalam sebuah kegiatan sosial dan kajian pemuda masjid. Pertemuan singkat yang penuh kesantunan menjadi awal mula doa-doa baik."
    },
    {
      phase: "Mulai Mengenal",
      date: "April 2024",
      icon: "bi-chat-heart",
      title: "Ta'aruf & Menyamakan Visi",
      description: "Dengan niat ibadah dan restu keluarga, kami mulai saling mengenal karakter, prinsip hidup, serta visi membangun keluarga yang sakinah, mawaddah, warahmah."
    },
    {
      phase: "Lamaran (Khitbah)",
      date: "Agustus 2026",
      icon: "bi-gem",
      title: "Ikatan Khitbah Kedua Keluarga",
      description: "Alhamdulillah, keluarga besar kedua belah pihak bertemu dalam suasana hangat dan penuh berkah untuk mengikat janji menuju jenjang pernikahan."
    },
    {
      phase: "Hari Pernikahan",
      date: "Desember 2026",
      icon: "bi-heart-fill",
      title: "Menyempurnakan Separuh Agama",
      description: "InsyaAllah pada hari yang suci ini, kami melangkah bersama mengucap ikrar suci di hadapan Allah SWT dan seluruh saksi yang hadir."
    }
  ],

  // 6. GALERI FOTO PREWEDDING
  gallery: [
    { src: "assets/img/gallery/galeri-2.jpeg", caption: "Langkah Menuju Halal" },
    { src: "assets/img/gallery/galeri-3.jpeg", caption: "Nuansa Alam & Ketenteraman" },
    { src: "assets/img/gallery/galeri-4.jpeg", caption: "Senyum Syukur & Harapan" },
    { src: "assets/img/gallery/galeri-5.jpeg", caption: "Harmoni dalam Kesederhanaan" }
  ],

  // 7. VIDEO PREWEDDING
  // Tipe: "local" (file mp4 lokal) atau "youtube" (ID video YouTube, misal "dQw4w9WgXcQ")
  video: {
    enabled: true,
    type: "youtube", // ganti ke "local" jika memakai file lokal
    localSrc: "assets/music/prewedding.mp4",
    youtubeId: "ysz5S6PUM-U", // Ganti dengan ID video YouTube prewedding Anda
    poster: "assets/img/cover.jpeg",
    caption: "Cuplikan Perjalanan Cinta & Doa Restu — Anar & Sri"
  },

  // 8. HADIAH PERNIKAHAN DIGITAL (WEDDING GIFT)
  weddingGift: {
    subtitle: "Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat memberi kado secara cashless.",
    dana: {
      enabled: true,
      accountName: "Anwar Syafrudin",
      number: "082145022899"
    },
    bri: {
      enabled: true,
      accountName: "SRIWULANDARI ABDULLAH",
      number: "348801057583533"
    },
    qris: {
      enabled: true,
      image: "assets/img/qris.jpg",
      merchantName: "Anar & Sri Wedding"
    },
    physicalGift: {
      enabled: true,
      recipientName: "Anwar Syafrudin & Sri Wulandari",
      phone: "082145022899",
      address: "Dsn Puutara II, RT 003 RW 002, Desa Puutara, Pulau Ende"
    },
    whatsappConfirmation: {
      phone: "082145022899", // Format internasional tanpa + atau 0 di depan
      defaultMessage: "Assalamu'alaikum Anar & Sri, saya ingin mengonfirmasi pengiriman tanda kasih/hadiah pernikahan."
    }
  },

  // 9. MUSIK LATAR
  music: {
    src: "assets/music/wedding.mp3",
    title: "Tiara Andini, Arsy Widianto - Lagu Pernikahan Kita",
    defaultVolume: 0.65
  },

  // 10. INTEGRASI BUKU TAMU & RSVP (GOOGLE APPS SCRIPT)
  guestbook: {
    firebaseUrl: "https://dbudangan1-default-rtdb.asia-southeast1.firebasedatabase.app/wishes.json",
    googleScriptUrl: "",
    initialDemoMessages: []
  },

  // 11. PENGATURAN TAMBAHAN
  settings: {
    enableEnvelopeEffect: true,
    reducedMotionDefault: false
  }
};