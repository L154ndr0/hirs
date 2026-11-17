import { Building2, Rocket } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const columns = [
  {
    icon: Rocket,
    phase: "Fase 1",
    title: "Victorias Rápidas",
    items: [
      "Pasar del botón Promocionar a Meta Ads Manager con creativos de modelo puesto (“NEW IN”).",
      "Activar la automatización oficial Comentario-a-DM: precio en USD/BCV y filtro de tallas en segundos.",
      "Ordenar el catálogo por drops en atom.bio, sin anuncios de terceros.",
    ],
  },
  {
    icon: Building2,
    phase: "Fase 2",
    title: "Infraestructura de Escala",
    items: [
      "Tienda propia en WordPress + WooCommerce, evitando la comisión extra del 2% de Shopify en Venezuela.",
      "Cálculo dual de precios con tasa BCV y Pago Móvil C2P automático.",
      "Afiliación e integración de Cashea para compras en cuotas.",
      "Meta Píxel + CAPI para medir compras reales.",
      "Verificación por video de Google Business Profile en Valencia.",
    ],
  },
];

export function Roadmap() {
  return (
    <section id="plan" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        index="04"
        eyebrow="Hoja de ruta"
        title={
          <>
            Un plan en 2 fases, <em className="font-normal text-primary">sin recargos innecesarios</em>
          </>
        }
      />
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {columns.map((c) => (
          <div key={c.title} className="rounded-sm border border-gold-line bg-card p-7 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="eyebrow text-primary">{c.phase}</p>
                <h3 className="text-2xl font-semibold text-foreground">{c.title}</h3>
              </div>
            </div>
            <div className="gold-rule my-7" />
            <ul className="space-y-4">
              {c.items.map((item) => (
                <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-foreground/85">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
