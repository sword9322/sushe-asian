import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Highlights } from "@/components/site/Highlights";
import { MenuPreview } from "@/components/site/MenuPreview";
import { FullMenu } from "@/components/site/FullMenu";
import { Gallery } from "@/components/site/Gallery";
import { Reservation } from "@/components/site/Reservation";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { site } from "@/data/site";
import { heroImage } from "@/data/gallery";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sushe Asian Food | Restaurante de Comida Asiática e Sushi em Almada" },
      {
        name: "description",
        content:
          "Sushe Asian Food, restaurante de comida asiática e sushi fresco em Almada. Consulte a ementa, veja a galeria e faça a sua reserva online.",
      },
      { property: "og:title", content: "Sushe Asian Food | Comida Asiática e Sushi em Almada" },
      {
        property: "og:description",
        content:
          "Cozinha asiática, sushi fresco e pratos para partilhar em Almada. Reserve a sua mesa online.",
      },
      { property: "og:type", content: "restaurant" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImage },
      { name: "twitter:image", content: heroImage },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: site.name,
          servesCuisine: ["Asian", "Japanese", "Sushi"],
          priceRange: "€€",
          telephone: site.phone,
          image: [heroImage],
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            postalCode: site.address.postal.split(" ")[0],
            addressLocality: "Almada",
            addressCountry: "PT",
          },
          openingHoursSpecification: [
            { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "19:00", closes: "23:59" },
            { "@type": "OpeningHoursSpecification", dayOfWeek: ["Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "12:00", closes: "15:00" },
            { "@type": "OpeningHoursSpecification", dayOfWeek: ["Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "19:00", closes: "23:59" },
          ],
          sameAs: [site.instagram].filter(Boolean),
          acceptsReservations: true,
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Intro />
        <Highlights />
        <MenuPreview />
        <FullMenu />
        <Gallery />
        <Reservation />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
