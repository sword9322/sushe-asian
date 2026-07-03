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

export type GalleryImage = { url: string; alt: string };

export const gallery: GalleryImage[] = [
  { url: g1.url, alt: "Rolinhos crocantes com molho no Sushe Asian Food" },
  { url: g2.url, alt: "Prato de sushi variado com apresentação cuidada" },
  { url: g3.url, alt: "Combinado de sushi fresco preparado no momento" },
  { url: g4.url, alt: "Nigiri e sashimi de peixe fresco" },
  { url: g5.url, alt: "Tataki de atum em cama de espinafres" },
  { url: g6.url, alt: "Poke bowl com salmão e vegetais" },
  { url: g7.url, alt: "Prato quente asiático" },
  { url: g8.url, alt: "Gunkan especial da casa" },
  { url: g9.url, alt: "Gyozas grelhadas com molho de soja" },
  { url: g10.url, alt: "Detalhe de sushi criativo" },
  { url: g11.url, alt: "Rolo especial do chef" },
  { url: g12.url, alt: "Sobremesa asiática com matcha" },
  { url: g13.url, alt: "Cocktail asiático refrescante" },
  { url: g14.url, alt: "Mesa preparada com pratos de partilha" },
  { url: g15.url, alt: "Detalhe da apresentação de sushi" },
];

export const heroImage = g5.url;
export const previewImages = [g2.url, g9.url, g6.url, g11.url];
