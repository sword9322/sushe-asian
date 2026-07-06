import { heroImage } from "@/data/gallery";
import { Sparkles, Leaf, Users, Calendar } from "lucide-react";

const badges = [
  { icon: Sparkles, label: "Sushi & Asian Food" },
  { icon: Leaf, label: "Ingredientes Frescos" },
  { icon: Users, label: "Ideal para almoços e jantares" },
  { icon: Calendar, label: "Reservas online" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Tataki de salmão e pratos asiáticos no Sushe Asian Food"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.55)_75%)]" />

      <div className="relative container-tight flex min-h-[100svh] flex-col justify-center pt-28 pb-16">
        <span className="eyebrow">
          <span className="h-px w-8 bg-gold" /> Almada · Asian Food Restaurant
        </span>
        <h1 className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.05] text-cream max-w-3xl">
          Sabores asiáticos, sushi fresco e{" "}
          <span className="text-gold italic">momentos memoráveis</span>.
        </h1>
        <p className="mt-6 max-w-xl text-base sm:text-lg text-cream/80">
          Uma experiência de cozinha asiática preparada com frescura,
          detalhe e sabor, num ambiente pensado para partilhar bons momentos.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#reservas"
            className="inline-flex items-center rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink hover:bg-gold-soft transition"
          >
            Reservar Mesa
          </a>
          <a
            href="#ementa"
            className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-cream hover:border-gold hover:text-gold transition"
          >
            Ver Ementa
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 max-w-2xl sm:grid-cols-4">
          {badges.map((b) => (
            <li
              key={b.label}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur px-3.5 py-2.5 text-xs text-cream/85"
            >
              <b.icon className="h-4 w-4 text-gold shrink-0" />
              <span className="truncate">{b.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/60 text-[11px] tracking-[0.3em] uppercase">
        Descer
      </div>
    </section>
  );
}
