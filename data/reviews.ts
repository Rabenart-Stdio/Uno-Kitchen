export interface FigmaReview {
  id: string;
  initials: string;
  name: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
  tags: string[];
}

export const RATING_STATS_FIGMA = {
  score: "4.9",
  maxScore: "5",
  subtext: "Hangat di hati, berkesan di lidah.",
  totalReviews: 128,
  distribution: [
    { stars: 5, count: 116, percentage: 91 },
    { stars: 4, count: 10, percentage: 8 },
    { stars: 3, count: 1, percentage: 1 },
    { stars: 2, count: 1, percentage: 1 },
    { stars: 1, count: 0, percentage: 0 },
  ],
};

export const CUSTOMER_REVIEWS_FIGMA: FigmaReview[] = [
  {
    id: "rev-1",
    initials: "NP",
    name: "Nadia Putri",
    date: "10 Nov 2026",
    rating: 5,
    title: "Camilan yang cepat jadi favorit.",
    comment:
      "Risolesnya renyah, isi ayamnya melimpah. Pas banget buat teman ngobrol sore bersama keluarga.",
    tags: ["Snack", "Risoles Ayam"],
  },
  {
    id: "rev-2",
    initials: "DA",
    name: "Dewi Anggraini",
    date: "08 Nov 2026",
    rating: 5,
    title: "Bingkisan kecil, kesan istimewa.",
    comment:
      "Pesan hampers untuk orang tua. Kemasannya rapi dan cantik, kuenya juga enak. Senang bisa kirim perhatian lewat makanan.",
    tags: ["Hampers", "Hampers Kue Kering"],
  },
  {
    id: "rev-3",
    initials: "RP",
    name: "Rizky Pratama",
    date: "06 Nov 2026",
    rating: 5,
    title: "Bikin perayaan lebih berkesan.",
    comment:
      "Cake untuk ulang tahun ibu sesuai pesanan. Teksturnya lembut dan manisnya pas.",
    tags: ["Cake", "Birthday Cake"],
  },
];
