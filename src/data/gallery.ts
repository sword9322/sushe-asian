import g1 from "@/assets/gallery/g1.asset.json";
import g2 from "@/assets/gallery/g2.asset.json";
import g3 from "@/assets/gallery/g3.asset.json";
import g4 from "@/assets/gallery/g4.asset.json";
import g5 from "@/assets/gallery/g5.asset.json";
import g6 from "@/assets/gallery/g6.asset.json";
import g7 from "@/assets/gallery/g7.asset.json";
import g8 from "@/assets/gallery/g8.asset.json";
import g9 from "@/assets/gallery/g9.asset.json";
import g10 from "@/assets/gallery/g10.asset.json";
import g11 from "@/assets/gallery/g11.asset.json";
import g12 from "@/assets/gallery/g12.asset.json";
import g13 from "@/assets/gallery/g13.asset.json";
import g14 from "@/assets/gallery/g14.asset.json";
import g15 from "@/assets/gallery/g15.asset.json";
import hero from "@/assets/gallery/hero.asset.json";

export type GalleryImage = { url: string; alt: string };

export const gallery: GalleryImage[] = [
  { url: g1.url, alt: "Hot rolls crocantes com cream cheese e cebolinho" },
  { url: g2.url, alt: "Cone crocante com tartare de salmão" },
  { url: g3.url, alt: "Sushi de salmão com topping crocante em taça artesanal" },
  { url: g4.url, alt: "Salada de algas wakame com lotus root frito" },
  { url: g5.url, alt: "Gyozas grelhadas com molho e sementes de sésamo" },
  { url: g6.url, alt: "Noodles de arroz com camarão e amendoins" },
  { url: g7.url, alt: "Pad Thai com camarão grelhado e amendoins" },
  { url: g8.url, alt: "Ramen com frango frito, ovo molinho e vegetais" },
  { url: g9.url, alt: "Tataki de salmão com sésamo negro e tobiko" },
  { url: g10.url, alt: "Tataki de atum com crosta de sésamo" },
  { url: g11.url, alt: "Arroz frito com ovo estrelado e legumes" },
  { url: g12.url, alt: "Bao buns pretos com recheio de marisco no bamboo steamer" },
  { url: g13.url, alt: "Uramaki de salmão e abacate com tobiko" },
  { url: g14.url, alt: "Bao buns pretos com camarão e ervas frescas" },
  { url: g15.url, alt: "Pad Thai artístico com ovos mexidos e brotos" },
];

export const heroImage = hero.url;
export const previewImages = [g3.url, g5.url, g7.url, g13.url];

/** Featured layout matching the original site gallery preview */
export const galleryPreview = [gallery[0], gallery[7], gallery[9], gallery[12]];
