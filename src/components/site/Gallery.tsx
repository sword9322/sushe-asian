import { gallery } from "@/data/gallery";

export function Gallery() {
  return (
    <section id="galeria" className="section-light py-24">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Galeria</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl">
            Sabor à vista
          </h2>
          <p className="mt-4 text-ink/70">
            Uma amostra dos pratos, texturas e detalhes que compõem a
            experiência Sushe.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {gallery.map((img, i) => (
            <figure
              key={img.url}
              className={`group relative overflow-hidden rounded-xl bg-ink/5 ${
                i % 7 === 0 ? "row-span-2 aspect-[3/5]" : "aspect-square"
              }`}
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
