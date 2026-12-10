import { SITE_CONFIG } from "@/config/site";

export interface PromoCard {
  id: string;
  label: string;
  title: string;
  description: string;
  buttonText: string;
  link: string;
  image: string;
  isExternal?: boolean;
}

export const PROMO_CARDS: PromoCard[] = [
  {
    id: "promo-kabar",
    label: "YANG TERBARU DARI DAPUR KAMI",
    title: "Promo & Kabar",
    description: "Temukan kreasi dan kabar terbaru Uno Kitchen di Instagram.",
    buttonText: "Lihat Instagram",
    link: SITE_CONFIG.instagramUrl,
    image: "/images/cookies-lebaran-figma.png",
    isExternal: true,
  },
  {
    id: "pesan-online",
    label: "DARI DAPUR, SAMPAI KE RUMAH",
    title: "Pesan online",
    description: "Pilih sajian untuk momenmu. Pesan langsung lewat WhatsApp.",
    buttonText: "Pesan via WhatsApp",
    link: `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=Halo%20Uno%20Kitchen!%20Saya%20ingin%20memesan%20makanan.`,
    image: "/images/nasikotak-stacked-figma.png",
    isExternal: true,
  },
  {
    id: "katering-acara",
    label: "UNTUK MOMEN PENUH ARTI",
    title: "Katering acara",
    description: "Sajian hangat untuk acara spesial, dengan menu dan porsi pilihanmu.",
    buttonText: "Diskusikan acara",
    link: `https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=Halo%20Uno%20Kitchen!%20Saya%20ingin%20konsultasi%20katering%20acara.`,
    image: "/images/ricebox-catering-figma.png",
    isExternal: true,
  },
  {
    id: "menu-favorit",
    label: "PILIH SAJIAN KESUKAANMU",
    title: "Menu favorit",
    description: "Dari hidangan rumahan hingga camilan manis untuk berbagi.",
    buttonText: "Jelajahi menu",
    link: "/menu",
    image: "/images/fruitsalad-figma.png",
  },
];
