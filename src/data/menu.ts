export type MenuItem = {
  name: string;
  price?: string;
  desc?: string;
  tags?: string[];
};

export type MenuCategory = {
  id: string;
  title: string;
  intro?: string;
  items: MenuItem[];
};

export const foodMenu: MenuCategory[] = [
  {
    id: "menus-degustacao",
    title: "Menus de Degustação",
    intro:
      "Menus individuais. Preços de almoço válidos apenas em dias úteis (exclui feriados e fins-de-semana).",
    items: [
      {
        name: "Menu Tradicional · 22 peças",
        desc: "2 Entradas de Sushi Tradicional + Combinado Tradicional",
        price: "16,90 € · 21,90 €",
      },
      {
        name: "Menu Fusão · 22 peças",
        desc: "2 Entradas Fusão + Combinado Fusão",
        price: "16,90 € · 21,90 €",
      },
      {
        name: "Menu Hot · 22 peças",
        desc: "2 Entradas Hot + Combinado Hot",
        price: "16,90 € · 21,90 €",
      },
      {
        name: "Menu Fusão Especial · 25 peças",
        desc: "2 Entradas Fusão Especial + Combinado Fusão Especial",
        price: "25,00 €",
        tags: ["Sugestão"],
      },
      {
        name: "Menu Ásia",
        desc: "2 Entradas Asiáticas + Ramen",
        price: "21,90 €",
        tags: ["Novo"],
      },
    ],
  },
  {
    id: "entradas-frias",
    title: "Entradas Frias",
    items: [
      { name: "Couvert", price: "4,00 €" },
      { name: "Salada Wakame", price: "5,00 €" },
      { name: "Edamame Trufado Spicy", price: "4,50 €" },
      { name: "Sunomono", price: "5,00 €" },
      { name: "Temaki Crunch", price: "6,50 €" },
      { name: "Ceviche Sushe", price: "14,00 €" },
      {
        name: "Sashimi com Caviar e Wasabi",
        price: "18,00 €",
        tags: ["Novo"],
      },
      { name: "Tacos", desc: "Salmão · Ceviche · Atum", price: "7,50 €" },
      {
        name: "Temaki",
        desc: "Salmão · Shiromi · Atum · Cheese · Califórnia",
        price: "7,50 €",
      },
    ],
  },
  {
    id: "entradas-quentes",
    title: "Entradas Quentes",
    items: [
      { name: "Gyozas de Frango", price: "6,50 €" },
      { name: "Gyozas de Wagyu", price: "6,50 €" },
      { name: "Gyozas de Vegetais", price: "6,50 €", tags: ["Vegetariano"] },
      { name: "Tempura de Camarão", price: "9,00 €" },
      {
        name: "Tempura de Camarão e Manjericão",
        price: "9,50 €",
        tags: ["Novo"],
      },
      { name: "Atsuy", price: "7,00 €" },
      { name: "Hot Roll", price: "8,50 €" },
      { name: "Tataki de Salmão · 8 peças", price: "13,00 €" },
      { name: "Tataki de Atum · 8 peças", price: "14,00 €" },
      { name: "Miso", price: "6,00 €" },
      { name: "Mini Bao Bun", price: "7,00 €", tags: ["Novo"] },
    ],
  },
  {
    id: "combinados",
    title: "Combinados de Sushi",
    items: [
      { name: "Tradicional · 20 peças", price: "23,00 €" },
      { name: "Fusão · 20 peças", price: "24,00 €" },
      {
        name: "Fusão do Chef · 30 peças",
        price: "36,00 €",
        tags: ["Novo", "Sugestão"],
      },
      { name: "Hot · 20 peças", price: "23,00 €" },
      {
        name: "Vegetariano · 18 peças",
        price: "21,00 €",
        tags: ["Vegetariano"],
      },
      { name: "Nigiri · 10 peças", price: "19,00 €" },
      {
        name: "Rolo do Chef",
        desc: "Rolo especial da casa",
        price: "18,00 €",
        tags: ["Novo"],
      },
    ],
  },
  {
    id: "gunkan",
    title: "Gunkan · 2 peças",
    items: [
      { name: "Shiromi", price: "7,00 €" },
      { name: "Hotate", price: "7,00 €" },
      { name: "Trufado", price: "7,00 €" },
      { name: "Padron", price: "7,00 €" },
      { name: "Foie Gras", price: "7,00 €" },
      { name: "Unagi", price: "7,00 €" },
      { name: "Gunkan Especial de Coentros", price: "6,50 €" },
    ],
  },
  {
    id: "nigiri-sashimi",
    title: "Nigiri e Sashimi · 4 peças",
    items: [
      { name: "Salmão", price: "6,00 €" },
      { name: "Atum", price: "6,00 €" },
      { name: "Shiromi", price: "6,00 €" },
      { name: "Camarão", price: "6,00 €" },
    ],
  },
  {
    id: "asia",
    title: "Sabores da Ásia",
    items: [
      {
        name: "Poke",
        desc: "Salmão · Sushe · Ceviche · Atum",
        price: "14,00 €",
      },
      {
        name: "Taiwan · 2 Baos",
        desc: "Camarão · Barriga de Porco · Tofu · Frango",
        price: "13,00 €",
      },
      {
        name: "Indonésia · Nasi Goreng",
        desc: "Camarão · Salmão · Barriga de Porco · Tofu · Frango",
        price: "14,00 €",
      },
      {
        name: "Tailândia · Pad Thai",
        desc: "Camarão · Salmão · Barriga de Porco · Tofu · Frango",
        price: "14,00 €",
      },
      {
        name: "Ramen",
        desc: "Barriga de Porco · Tofu · Frango",
        price: "16,00 €",
      },
    ],
  },
  {
    id: "sobremesas",
    title: "Sobremesas",
    items: [
      {
        name: "Mousse de Chocolate com KitKat e Bola de Gelado",
        price: "6,50 €",
      },
      { name: "Pannacota de Matcha", price: "6,50 €" },
      { name: "Semifrio de Yuzu", price: "7,50 €", tags: ["Novo"] },
      { name: "Mochis · Par", price: "6,50 €" },
    ],
  },
];

export const drinksMenu: MenuCategory[] = [
  {
    id: "refrigerantes",
    title: "Refrigerantes e Águas",
    items: [
      { name: "Água 0,50 L", price: "1,50 €" },
      { name: "Água das Pedras", price: "1,80 €" },
      { name: "Coca-Cola", price: "2,60 €" },
      { name: "Coca-Cola Zero", price: "2,60 €" },
      { name: "7up", price: "2,60 €" },
      { name: "Sumol Ananás", price: "2,60 €" },
      { name: "Sumol Laranja", price: "2,60 €" },
      { name: "Nestea Manga Ananás", price: "2,60 €" },
      { name: "Nestea Limão", price: "2,60 €" },
      { name: "Nestea Pêssego", price: "2,60 €" },
    ],
  },
  {
    id: "infusoes",
    title: "Infusões",
    intro: "Consultar disponibilidade.",
    items: [
      { name: "Infusões Quentes · Bule", price: "3,20 €" },
      { name: "Infusões Frias · Copo", price: "2,50 €" },
      { name: "Matcha Latte", price: "6,00 €", tags: ["Novo"] },
    ],
  },
  {
    id: "limonadas",
    title: "Limonadas",
    items: [
      { name: "Limonada", price: "2,80 €" },
      { name: "Limonada de Hibiscos", price: "2,80 €" },
      { name: "Limonada de Maracujá", price: "2,80 €" },
    ],
  },
  {
    id: "cervejas",
    title: "Cervejas",
    items: [
      { name: "Heineken · 25 cl", price: "2,50 €" },
      { name: "Heineken · 50 cl", price: "4,50 €" },
      { name: "Asiática / Japonesa", price: "3,90 €" },
      { name: "Bandida do Pomar", price: "3,00 €" },
    ],
  },
  {
    id: "sake-sangria",
    title: "Saqué e Sangrias",
    items: [
      { name: "Saqué da Casa · Dose", price: "9,00 €" },
      { name: "Sangria de Lichias", price: "18,00 €" },
      { name: "Sangria Bandida · Cidra", price: "18,00 €" },
      { name: "Sangria Tradicional", price: "17,00 €" },
    ],
  },
  {
    id: "cocktails",
    title: "Cocktails",
    items: [
      { name: "Caipirinha", price: "6,50 €" },
      { name: "Saquerinha", price: "7,00 €" },
      { name: "Mojito", price: "6,50 €" },
      { name: "Mojito de Lichia e Hibiscos", price: "7,00 €" },
    ],
  },
  {
    id: "gins-whiskeys",
    title: "Gins e Whiskeys",
    items: [
      { name: "Gin Bombay", price: "8,00 €" },
      { name: "Hendrick's", price: "13,00 €" },
      { name: "Bulldog", price: "13,00 €" },
      { name: "Roku", price: "15,00 €" },
      { name: "Jameson", price: "6,00 €" },
      { name: "Nikka", price: "14,00 €" },
    ],
  },
  {
    id: "vinhos",
    title: "Vinhos",
    intro: "Brancos, rosés, verdes e tintos por garrafa.",
    items: [
      { name: "Branco · Vinhas de Murça (Douro)", price: "17,00 €" },
      { name: "Branco · Invisível (Alentejo)", price: "32,00 €" },
      {
        name: "Branco · Vicentino Sauvignon Blanc (Alentejo)",
        price: "28,00 €",
      },
      { name: "Branco · Altano (Douro)", price: "19,00 €" },
      { name: "Rosé · Vinhas de Murça (Douro)", price: "17,00 €" },
      { name: "Verde · Muralhas (Minho)", price: "15,00 €" },
      { name: "Verde · Deu La Deu (Minho)", price: "18,00 €" },
      { name: "Tinto · Vinhas de Murça (Douro)", price: "17,00 €" },
      { name: "Tinto · Marquês de Borba (Alentejo)", price: "19,00 €" },
    ],
  },
];
