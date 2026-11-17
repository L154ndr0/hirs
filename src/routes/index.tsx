import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/hirs/Navbar";
import { Hero } from "@/components/hirs/Hero";
import { Findings } from "@/components/hirs/Findings";
import { FlowTabs } from "@/components/hirs/FlowTabs";
import { ImpactChart } from "@/components/hirs/ImpactChart";
import { Roadmap } from "@/components/hirs/Roadmap";
import { Booking } from "@/components/hirs/Booking";
import { Footer } from "@/components/hirs/Footer";
import { WhatsAppFloat } from "@/components/hirs/WhatsAppFloat";

const title = "HIRS Clothing | Diagnóstico Estratégico de Crecimiento";
const description =
  "Auditoría de conversión, Meta Ads y e-commerce para HIRS Clothing en Valencia: hallazgos, simulador de cierre y plan en 2 fases con Cashea, BCV y Pago Móvil.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Findings />
        <FlowTabs />
        <ImpactChart />
        <Roadmap />
        <Booking />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
