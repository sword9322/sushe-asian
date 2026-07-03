import { useState } from "react";
import { foodMenu, drinksMenu, type MenuCategory } from "@/data/menu";

function MenuList({ category }: { category: MenuCategory }) {
  return (
    <div>
      {category.intro && (
        <p className="mb-6 text-sm text-cream/60 max-w-2xl">{category.intro}</p>
      )}
      <ul className="divide-y divide-white/10">
        {category.items.map((it) => (
          <li key={it.name} className="grid grid-cols-[1fr_auto] gap-4 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-lg text-cream">
                  {it.name}
                </span>
                {it.tags?.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-gold/50 text-gold px-2 py-0.5 text-[10px] uppercase tracking-wider"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {it.desc && (
                <p className="mt-1 text-sm text-cream/60">{it.desc}</p>
              )}
            </div>
            {it.price && (
              <span className="shrink-0 font-medium text-gold whitespace-nowrap self-start">
                {it.price}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tabs({
  categories,
  active,
  onChange,
}: {
  categories: MenuCategory[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-none">
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => onChange(c.id)}
          className={`shrink-0 rounded-full border px-4 py-2 text-xs sm:text-sm transition ${
            active === c.id
              ? "border-gold bg-gold text-ink"
              : "border-white/15 text-cream/80 hover:border-gold/50 hover:text-gold"
          }`}
        >
          {c.title}
        </button>
      ))}
    </div>
  );
}

export function FullMenu() {
  const [tab, setTab] = useState<"food" | "drinks">("food");
  const [foodCat, setFoodCat] = useState(foodMenu[0].id);
  const [drinkCat, setDrinkCat] = useState(drinksMenu[0].id);

  const cats = tab === "food" ? foodMenu : drinksMenu;
  const activeId = tab === "food" ? foodCat : drinkCat;
  const setActiveId = tab === "food" ? setFoodCat : setDrinkCat;
  const active = cats.find((c) => c.id === activeId) ?? cats[0];

  return (
    <section id="ementa" className="py-24">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Ementa</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl">
            A nossa <em className="text-gold not-italic">carta</em>
          </h2>
          <p className="mt-4 text-cream/70">
            Preços incluem IVA à taxa legal em vigor. Para informações sobre
            alergénios, contacte a equipa do restaurante.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-white/15 p-1">
            <button
              onClick={() => setTab("food")}
              className={`rounded-full px-6 py-2 text-sm transition ${
                tab === "food"
                  ? "bg-gold text-ink"
                  : "text-cream/70 hover:text-cream"
              }`}
            >
              Comida
            </button>
            <button
              onClick={() => setTab("drinks")}
              className={`rounded-full px-6 py-2 text-sm transition ${
                tab === "drinks"
                  ? "bg-gold text-ink"
                  : "text-cream/70 hover:text-cream"
              }`}
            >
              Bebidas
            </button>
          </div>
        </div>

        <div className="mt-8">
          <Tabs categories={cats} active={activeId} onChange={setActiveId} />
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
          <h3 className="font-display text-2xl sm:text-3xl text-cream mb-2">
            {active.title}
          </h3>
          <span className="gold-divider mb-6" />
          <MenuList category={active} />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#reservas"
            className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink hover:bg-gold-soft transition"
          >
            Reservar Mesa
          </a>
          <a
            href="#contactos"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-cream hover:border-gold hover:text-gold transition"
          >
            Contactar Restaurante
          </a>
        </div>
      </div>
    </section>
  );
}
