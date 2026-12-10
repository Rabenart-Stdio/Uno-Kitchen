export const SITE_CONFIG = {
  name: "Uno Kitchen",
  tagline: "Rasa rumahan. Momen istimewa.",
  description: "Dari cemilan sehari-hari hingga sajian perayaan, kami hadirkan kelezatan autentik dengan sentuhan cinta resep keluarga.",
  
  // ==========================================
  // WHATSAPP CONFIGURATION (FITUR UTAMA)
  // Nomor WhatsApp admin tujuan pemesanan (format internasional tanpa tanda + atau 0 di depan)
  // ==========================================
  adminWhatsApp: "6281803224465",
  formattedWhatsApp: "+62 818-0322-4465",
  
  // Contact details
  email: "halo@unokitchen.com",
  instagram: "@unokitchenku",
  instagramUrl: "https://www.instagram.com/unokitchenku?avpt=ZDNlZDc0MzIxNw==",
  tiktok: "@unokitchen",
  tiktokUrl: "https://www.tiktok.com/@unokitchen?_r=1&_t=ZS-9C6aLvKkQuV",
  address: "Surabaya Selatan, Jawa Timur, Indonesia",
  kitchenHours: "Setiap Hari 08.00 - 18.00 WIB",
  
  // Delivery & Order Rules
  defaultDeliveryFee: 15000,
  minOrderAmount: 20000,
  freeDeliveryThreshold: 300000,
  
  // Available Voucher Codes
  vouchers: {
    UNOHEMAT: {
      discount: 10000,
      description: "Potongan Rp 10.000 untuk pelanggan setia",
      minOrder: 50000,
    },
    SELAMATDATANG: {
      discount: 15000,
      description: "Diskon Rp 15.000 spesial pesanan pertama",
      minOrder: 100000,
    },
  } as Record<string, { discount: number; description: string; minOrder: number }>,
};
