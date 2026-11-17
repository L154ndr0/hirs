import { Megaphone, MessageSquareWarning, Store, TrendingUp } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const findings = [
  {
    icon: TrendingUp,
    tag: "Demanda",
    title: "Demanda orgánica real ya validada",
    stat: "157",
    statLabel: "likes + 9 compartidos en 19 h",
    body: "Con ~4.946 seguidores en Instagram, los lanzamientos de noviembre logran entre 25 y 35 comentarios directos (“¿precio?”, “precio de ambos”). El interés por la marca ya existe.",
  },
  {
    icon: MessageSquareWarning,
    tag: "Fuga",
    title: "Fuga silenciosa en el “Respuesta al Privado”",
    stat: "25–35",
    statLabel: "consultas por post respondidas a mano",
    body: "Responder precios uno por uno frena la compra impulsiva nocturna y satura la bandeja cuando corre pauta paga. En streetwear el comprador decide rápido al ver precio, talla y facilidad de pago.",
  },
  {
    icon: Megaphone,
    tag: "Pauta",
    title: "Anuncio activo limitado por “Promocionar”",
    stat: "17",
    statLabel: "ubicaciones de Ads Manager sin usar",
    body: "La campaña vigente desde el 16 de noviembre de 2026 (ID 1428237309081155) corre como Boost Post con hashtags en el copy y fotos planas, sin segmentación avanzada, creativos con modelo puesto (“NEW IN”) ni medición real de compras (CAPI).",
  },
  {
    icon: Store,
    tag: "Checkout",
    title: "Techo del Link-in-Bio frente a Cashea y BCV",
    stat: "0",
    statLabel: "pasos de pago automáticos hoy",
    body: "Un enlace puente sin stock en vivo por tallas ni checkout con tasa BCV automática, Pago Móvil C2P y Cashea da ventaja a competidores nacionales que ya muestran iniciales en cuotas sin interés.",
  },
];

export function Findings() {
  return (
    <section id="hallazgos" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        index="01"
        eyebrow="Resumen de hallazgos"
        title={
          <>
            Cuatro puntos donde hoy <em className="font-normal text-primary">se escapa la venta</em>
          </>
        }
        intro="Análisis del perfil @hirscloth, la pauta activa y el recorrido de compra actual."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {findings.map((f) => (
          <article
            key={f.title}
            className="group relative flex flex-col overflow-hidden rounded-sm border border-gold-line bg-espresso-gradient p-7 shadow-card transition-colors hover:border-primary/60 sm:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-line text-primary">
                <f.icon className="h-5 w-5" />
              </span>
              <span className="eyebrow text-muted-foreground">{f.tag}</span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-foreground">{f.title}</h3>
            <div className="mt-5 flex items-baseline gap-3 border-y border-gold-line py-4">
              <span className="font-display text-4xl font-semibold text-primary">{f.stat}</span>
              <span className="text-sm text-muted-foreground">{f.statLabel}</span>
            </div>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
