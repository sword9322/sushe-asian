import { useState } from "react";
import { gallery, galleryPreview } from "@/data/gallery";

function GalleryImage({
  img,
  className = "",
}: {
  img: { url: string; alt: string };
  className?: string;
}) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-xl bg-ink/5 ${className}`}
    >
      <img
        src={img.url}
        alt={img.alt}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
    </figure>
  );
}

export function Gallery() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="galeria" className="section-light py-24">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Galeria</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl">
            A nossa cozinha em imagens
          </h2>
          <span className="gold-divider mx-auto mt-6" />
        </div>

        {!showAll ? (
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <GalleryImage
                img={galleryPreview[0]}
                className="col-span-1 row-span-2 aspect-[3/5] sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]"
              />
              <GalleryImage
                img={galleryPreview[1]}
                className="aspect-square sm:col-span-1"
              />
              <GalleryImage
                img={galleryPreview[2]}
                className="aspect-square sm:col-span-1"
              />
              <GalleryImage
                img={galleryPreview[3]}
                className="col-span-2 aspect-[2/1] sm:col-span-2"
              />
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="inline-flex items-center rounded-full bg-ink px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-cream hover:bg-ink-2 transition"
              >
                Mostrar tudo
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {gallery.map((img, i) => (
                <GalleryImage
                  key={img.url}
                  img={img}
                  className={
                    i % 7 === 0 ? "row-span-2 aspect-[3/5]" : "aspect-square"
                  }
                />
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll(false)}
                className="inline-flex items-center rounded-full border border-ink/20 px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-ink hover:border-gold hover:text-gold transition"
              >
                Mostrar menos
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
