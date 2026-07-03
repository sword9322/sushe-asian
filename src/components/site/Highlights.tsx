import { Fish, Utensils, Users, Leaf, CalendarCheck, Sparkles } from "lucide-react";

const items = [
  {
    icon: Fish,
    title: "Sushi Fresco",
    desc: "Peça de peixe selecionada e preparada no momento por sushi chefs experientes.",
  },
  {
    icon: Utensils,
    title: "Cozinha Asiática",
    desc: "Pad Thai, Nasi Goreng, Ramen, Bao e outros clássicos de vários países da Ásia.",
  },
  {
    icon: Users,
    title: "Pratos para Partilhar",
    desc: "Combinados, entradas e menus pensados para viver a mesa em conjunto.",
  },
  {
    icon: Leaf,
    title: "Opções Vegetarianas",
    desc: "Gyozas de vegetais, combinados vegetarianos e pratos com tofu para todos os gostos.",
  },
  {
    icon: Sparkles,
    title: "Ambiente Acolhedor",
    desc: "Um espaço elegante e descontraído, ideal para grupos e ocasiões especiais.",
  },
  {
    icon: CalendarCheck,
    title: "Reserva Simples",
    desc: "Peça a sua mesa online em poucos segundos — recebemos o pedido diretamente.",
  },
];

export function Highlights() {
  return (
    <section className="py-24 bg-ink-2/40 border-y border-white/5">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Porquê o Sushe</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Uma ementa pensada para <em className="text-gold not-italic">partilhar</em>.
          </h2>
          <p className="mt-4 text-cream/70">
            Frescura, técnica e detalhe em cada prato — do sushi tradicional
            aos sabores mais atrevidos de fusão.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <article
              key={it.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 hover:border-gold/40 hover:bg-white/[0.05] transition"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold/10 text-gold">
                <it.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl text-cream">
                {it.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">
                {it.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
