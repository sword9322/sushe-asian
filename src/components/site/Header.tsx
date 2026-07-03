import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { site } from "@/data/site";

const nav = [
  { href: "#inicio", label: "Início" },
  { href: "#ementa", label: "Ementa" },
  { href: "#galeria", label: "Galeria" },
  { href: "#reservas", label: "Reservas" },
  { href: "#sobre", label: "Sobre Nós" },
  { href: "#contactos", label: "Contactos" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <div className="container-tight flex items-center justify-between py-3">
        <a href="#inicio" className="flex items-center gap-3 group">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 text-gold font-display text-lg leading-none">
            S
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-lg text-cream">
              {site.name}
            </span>
            <span className="text-[10px] tracking-[0.28em] uppercase text-gold/80">
              {site.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-cream/85 hover:text-gold transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneRaw}`}
            aria-label="Telefone do restaurante"
            className="hidden md:inline-grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/80 hover:text-gold hover:border-gold/50 transition"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href="#reservas"
            className="hidden sm:inline-flex items-center rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink hover:bg-gold-soft transition-colors"
          >
            Reservar Mesa
          </a>
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="container-tight pb-6 pt-2 flex flex-col gap-1 border-t border-white/10">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-cream/90 hover:text-gold text-base"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#reservas"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink"
          >
            Reservar Mesa
          </a>
        </div>
      </div>
    </header>
  );
}
