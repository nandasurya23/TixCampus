export const events = [
  {
    id: 1,
    slug: "seminar-teknologi-kampus-2026",
    title: "Seminar Teknologi Kampus 2026",
    date: "20 Maret 2026",
    time: "09:00 - 15:00 WIB",
    location: "Universitas Indonesia, Depok",
    banner: "/events/seminar.jpg",

    organizer: {
      name: "BEM Fakultas Ilmu Komputer UI",
      email: "bemfasilkom@ui.ac.id",
    },

    description:
      "Seminar teknologi terbesar di kampus dengan pembicara dari industri startup dan software engineering Indonesia.",

    highlights: [
      "🎤 Pembicara dari Startup Unicorn",
      "📌 Networking Session",
      "🎁 Doorprize untuk peserta",
      "📜 Sertifikat Nasional",
    ],

    tickets: [
      {
        name: "Reguler",
        price: 25000,
        quota: 200,
      },
      {
        name: "VIP + Sertifikat Premium",
        price: 75000,
        quota: 50,
      },
    ],

    terms: [
      "Tiket hanya berlaku untuk 1 orang.",
      "QR Code wajib ditunjukkan saat masuk venue.",
      "Tiket tidak dapat diuangkan kembali.",
    ],
  },

  {
    id: 2,
    slug: "music-fest-indie-night",
    title: "Music Fest Indie Night",
    date: "2 April 2026",
    time: "19:00 - 23:59 WIB",
    location: "Lapangan Parkir SCBD, Jakarta Selatan",
    banner: "/events/music.jpg",

    organizer: {
      name: "Jakarta Indie Community",
      email: "support@jakartaindie.com",
    },

    description:
      "Festival musik indie untuk anak muda dengan vibes alternative rock sepanjang malam. Lineup band indie lokal terbaik.",

    highlights: [
      "🎸 Live performance 6 band",
      "🔥 Special Guest Star",
      "🍔 Food & Drink Booth",
      "📸 Photobooth Area",
    ],

    tickets: [
      {
        name: "Early Bird",
        price: 75000,
        quota: 100,
      },
      {
        name: "Reguler",
        price: 120000,
        quota: 300,
      },
      {
        name: "VIP Front Stage",
        price: 250000,
        quota: 30,
      },
    ],

    terms: [
      "Tiket berlaku untuk 1 kali masuk.",
      "Dilarang membawa alkohol dan senjata tajam.",
      "Event berlangsung outdoor, datang lebih awal.",
    ],
  },

  {
    id: 3,
    slug: "workshop-uiux-beginner",
    title: "Workshop UI/UX Beginner",
    date: "15 April 2026",
    time: "13:00 - 17:00 WIB",
    location: "Co-Working Space Braga, Bandung",
    banner: "/events/workshop.jpg",

    organizer: {
      name: "Design Culture ID",
      email: "hello@designculture.id",
    },

    description:
      "Workshop intensif UI/UX dari nol sampai bisa bikin portfolio profesional di Figma bersama mentor berpengalaman.",

    highlights: [
      "🎨 Belajar Figma dari basic",
      "📱 UI Design + UX Flow",
      "🧑‍🏫 Mentor dari Product Company",
      "📂 Portfolio Review Session",
    ],

    tickets: [
      {
        name: "Student Pass",
        price: 50000,
        quota: 80,
      },
      {
        name: "Professional Pass",
        price: 150000,
        quota: 40,
      },
    ],

    terms: [
      "Wajib membawa laptop sendiri.",
      "Tiket tidak dapat dipindahtangankan.",
      "Akses materi workshop setelah event selesai.",
    ],
  },
];
