import { Instagram, Phone, MapPin } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink-2 border-t border-white/10 pt-16 pb-8">
      <div className="container-tight grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/60 text-gold font-display text-lg">
              S
            </span>
            <div>
              <div className="font-display text-xl text-cream">{site.name}</div>
              <div className="text-[10px] tracking-[0.28em] uppercase text-gold/80">
                {site.tagline}
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-cream/60 leading-relaxed">
            Restaurante de cozinha asiática e sushi fresco em Almada. Pratos
            preparados no momento, para partilhar em família ou com amigos.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/70 hover:text-gold hover:border-gold/40 transition"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`tel:${site.phoneRaw}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/70 hover:text-gold hover:border-gold/40 transition"
              aria-label="Telefone"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-gold">Navegar</h4>
          <ul className="mt-5 space-y-2 text-sm">
            {[
              ["#inicio", "Início"],
              ["#ementa", "Ementa"],
              ["#galeria", "Galeria"],
              ["#reservas", "Reservas"],
              ["#sobre", "Sobre Nós"],
              ["#contactos", "Contactos"],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="text-cream/70 hover:text-gold transition">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-gold">Contactos</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <span>{site.address.street}, {site.address.postal}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold shrink-0" />
              <a href={`tel:${site.phoneRaw}`} className="hover:text-gold">
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-4 w-4 text-gold shrink-0" />
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-tight mt-12 flex flex-col-reverse gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-cream/50">
        <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><a href="#" className="hover:text-gold">Política de Privacidade</a></li>
          <li><a href="#" className="hover:text-gold">Termos e Condições</a></li>
          <li>
            <a
              href="https://www.livroreclamacoes.pt/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Livro de Reclamações
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
