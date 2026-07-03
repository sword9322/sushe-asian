import { MapPin, Phone, Instagram, Clock, ExternalLink } from "lucide-react";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="contactos" className="py-24 border-t border-white/5">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Contactos</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl">
            Estamos à sua <em className="text-gold not-italic">espera</em>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <iframe
              title="Localização Sushe Asian Food"
              src={site.address.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          <div className="grid gap-4">
            <InfoCard icon={MapPin} title="Morada">
              <p>{site.address.street}</p>
              <p>{site.address.postal}, {site.address.country}</p>
              <a
                href={site.address.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm text-gold hover:underline"
              >
                Abrir no Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </InfoCard>
            <InfoCard icon={Phone} title="Contacto">
              <a
                href={`tel:${site.phoneRaw}`}
                className="hover:text-gold transition"
              >
                {site.phone}
              </a>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-medium text-ink hover:bg-gold-soft transition"
                >
                  <Phone className="h-3.5 w-3.5" /> Ligar
                </a>
                <a
                  href="#reservas"
                  className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-cream hover:border-gold hover:text-gold transition"
                >
                  Reservar Mesa
                </a>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-cream hover:border-gold hover:text-gold transition"
                >
                  <Instagram className="h-3.5 w-3.5" /> Instagram
                </a>
              </div>
            </InfoCard>
            <InfoCard icon={Clock} title="Horário">
              <ul className="grid grid-cols-1 gap-1 text-sm">
                {site.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between gap-4 border-b border-white/5 py-1.5 last:border-0"
                  >
                    <span className="text-cream/85">{h.day}</span>
                    <span
                      className={
                        h.closed ? "text-cream/40" : "text-gold text-right"
                      }
                    >
                      {h.value}
                    </span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-gold/10 text-gold">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg text-cream">{title}</h3>
      </div>
      <div className="mt-4 text-cream/75 text-sm">{children}</div>
    </div>
  );
}
