import { gallery } from "@/data/gallery";

export function About() {
  return (
    <section id="sobre" className="section-light py-24">
      <div className="container-tight grid gap-12 lg:grid-cols-2 items-center">
        <div className="grid grid-cols-2 gap-4">
          <img
            src={gallery[2].url}
            alt="Sushi de salmão com topping crocante no Sushe Asian Food"
            loading="lazy"
            className="rounded-2xl aspect-[3/4] object-cover shadow-soft"
          />
          <img
            src={gallery[8].url}
            alt="Tataki de salmão com sésamo negro no Sushe Asian Food"
            loading="lazy"
            className="rounded-2xl aspect-[3/4] object-cover shadow-soft mt-10"
          />
        </div>
        <div>
          <span className="eyebrow">Sobre nós</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Uma experiência asiática em <em className="text-gold not-italic">Almada</em>.
          </h2>
          <span className="gold-divider mt-6" />
          <div className="mt-6 space-y-4 text-ink/80">
            <p>
              O Sushe Asian Food nasce da vontade de partilhar a riqueza da
              cozinha asiática num ambiente descontraído e cuidado. Aqui,
              autenticidade e criatividade caminham lado a lado — do sushi
              tradicional aos pratos mais atrevidos de fusão.
            </p>
            <p>
              Trabalhamos com ingredientes frescos, técnica e detalhe, para
              proporcionar refeições que se lembram. Um espaço pensado para
              partilhar em família, com amigos ou em ocasiões especiais.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#reservas"
              className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream hover:bg-ink-2 transition"
            >
              Reservar Mesa
            </a>
            <a
              href="#ementa"
              className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink hover:border-gold hover:text-gold transition"
            >
              Ver Ementa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
