import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/data/site";

export function FloatingCTA() {
  return (
    <>
      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 sm:hidden border-t border-white/10 bg-ink/95 backdrop-blur px-4 py-3 flex gap-2">
        <a
          href={`tel:${site.phoneRaw}`}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm text-cream"
        >
          <Phone className="h-4 w-4" /> Ligar
        </a>
        <a
          href="#reservas"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-medium text-ink"
        >
          <CalendarCheck className="h-4 w-4" /> Reservar
        </a>
      </div>

      {/* Desktop floating reserve button */}
      <a
        href="#reservas"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink shadow-gold hover:bg-gold-soft transition"
      >
        <CalendarCheck className="h-4 w-4" /> Reservar Mesa
      </a>
    </>
  );
}
