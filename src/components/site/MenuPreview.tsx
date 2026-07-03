import { previewImages } from "@/data/gallery";
import { ArrowRight } from "lucide-react";

const cards = [
  { title: "Sushi & Combinados", desc: "Tradicional, Fusão, Hot e Vegetariano." },
  { title: "Entradas Quentes", desc: "Gyozas, tempuras, tatakis e bao buns." },
  { title: "Sabores da Ásia", desc: "Pad Thai, Nasi Goreng, Poke e Ramen." },
  { title: "Sobremesas", desc: "Mochis, matcha, yuzu e chocolate." },
];

export function MenuPreview() {
  return (
    <section className="section-light py-24">
      <div className="container-tight">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="eyebrow">Ementa em destaque</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Uma viagem gastronómica <em className="text-gold not-italic">pela Ásia</em>.
            </h2>
            <p className="mt-4 text-ink/70">
              Explore uma seleção de categorias e descubra a variedade da
              nossa carta — do sushi mais clássico às experiências de fusão.
            </p>
          </div>
          <a
            href="#ementa"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-gold transition self-start lg:self-end"
          >
            Ver ementa completa
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {previewImages.map((src, i) => (
            <article
              key={src}
              className="group overflow-hidden rounded-2xl bg-white shadow-soft border border-ink/5"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={src}
                  alt={cards[i].title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg">{cards[i].title}</h3>
                <p className="mt-1 text-sm text-ink/60">{cards[i].desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
