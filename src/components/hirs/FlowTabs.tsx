import { useState } from "react";
import { Check, Clock, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import flatlayImg from "@/assets/shirt-flatlay.jpg";
import modelImg from "@/assets/model-newin.jpg";

type TabId = "actual" | "fase1" | "fase2";

const tabs: { id: TabId; step: string; label: string }[] = [
  { id: "actual", step: "Hoy", label: "Flujo Actual: Boost Post + DM Manual" },
  { id: "fase1", step: "Fase 1", label: "Ads Manager + Bot Oficial DM" },
  { id: "fase2", step: "Fase 2", label: "Tienda WooCommerce + Cashea + BCV" },
];

const steps: Record<TabId, { friction: string; time: string; items: string[] }> = {
  actual: {
    friction: "Fricción alta",
    time: "Horas hasta el pago",
    items: [
      "Foto plana de la Camp Shirt en el piso, publicada con “Promocionar”.",
      "El usuario comenta “Precio” y queda esperando.",
      "Respuesta manual al privado, a veces horas después.",
      "Pregunta si queda su talla; nueva espera.",
      "Coordina el pago a mano: datos, capture y confirmación.",
    ],
  },
  fase1: {
    friction: "Fricción media",
    time: "Segundos hasta el precio",
    items: [
      "Anuncio en Ads Manager con modelo puesto y estética “NEW IN”.",
      "Quien comenta “INFO” recibe al instante un DM por la API oficial de Meta.",
      "El DM incluye precio en USD y Bs, y tallas disponibles.",
      "Botón directo a WhatsApp con el cliente ya precalificado.",
    ],
  },
  fase2: {
    friction: "Fricción mínima",
    time: "Pedido cobrado en minutos",
    items: [
      "El cliente elige talla S / M / L con stock real.",
      "Ve precio dual: USD y Bs a tasa BCV del día.",
      "Paga la inicial con Cashea o con Pago Móvil C2P automático.",
      "El servidor reporta la compra real a Meta vía CAPI.",
    ],
  },
};

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[19rem] rounded-[2.2rem] border border-gold-line bg-espresso-deep p-2.5 shadow-card">
      <div className="overflow-hidden rounded-[1.8rem] bg-background">
        <div className="flex items-center gap-2 border-b border-gold-line px-4 py-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-espresso font-brand text-[0.6rem] text-primary">
            H
          </span>
          <span className="text-xs font-semibold text-foreground">hirscloth</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Bubble({ from, children }: { from: "user" | "brand"; children: React.ReactNode }) {
  return (
    <div className={cn("flex", from === "brand" ? "justify-start" : "justify-end")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3 py-2 text-[0.72rem] leading-snug",
          from === "brand" ? "bg-espresso text-foreground" : "bg-navy text-navy-foreground",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function MockActual() {
  return (
    <PhoneFrame>
      <img
        src={flatlayImg}
        alt="Camisa camp shirt fotografiada en el piso"
        width={816}
        height={816}
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <div className="space-y-2 p-4 text-[0.72rem]">
        <p className="text-muted-foreground">
          <b className="text-foreground">carlos.vlc</b> ¿Precio?
        </p>
        <p className="text-muted-foreground">
          <b className="text-foreground">andres_rr</b> precio de ambos
        </p>
        <p className="text-muted-foreground">
          <b className="text-foreground">hirscloth</b> Respuesta al privado 📩
        </p>
        <p className="flex items-center gap-1.5 pt-1 text-destructive">
          <Clock className="h-3.5 w-3.5" /> Cliente esperando…
        </p>
      </div>
    </PhoneFrame>
  );
}

function MockFase1() {
  return (
    <PhoneFrame>
      <div className="relative">
        <img
          src={modelImg}
          alt="Modelo con camp shirt azul marino, creativo NEW IN"
          width={800}
          height={1008}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover object-top"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-navy px-2 py-1 font-brand text-[0.6rem] tracking-[0.2em] text-navy-foreground">
          NEW IN
        </span>
        <span className="absolute right-3 top-3 rounded-sm bg-crimson px-2 py-1 text-[0.55rem] font-bold tracking-wider text-crimson-foreground">
          DROP LIMITADO
        </span>
      </div>
      <div className="space-y-2.5 p-4">
        <Bubble from="user">INFO</Bubble>
        <Bubble from="brand">
          <b>Camp Shirt Navy Stripe</b>
          <br />
          $48 · Bs a tasa BCV del día
          <br />
          Tallas: S · M · L
        </Bubble>
        <div className="flex justify-start">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[0.68rem] font-semibold text-primary-foreground">
            <MessageCircle className="h-3.5 w-3.5" /> Comprar por WhatsApp
          </span>
        </div>
        <p className="flex items-center gap-1.5 text-[0.68rem] text-primary">
          <Zap className="h-3.5 w-3.5" /> Respuesta en 2 segundos
        </p>
      </div>
    </PhoneFrame>
  );
}

function MockFase2() {
  const [size, setSize] = useState("M");
  const [pay, setPay] = useState<"cashea" | "c2p">("cashea");
  const stock: Record<string, number> = { S: 2, M: 5, L: 1 };
  return (
    <PhoneFrame>
      <div className="flex gap-3 border-b border-gold-line p-4">
        <img
          src={modelImg}
          alt="Camp shirt azul marino"
          width={800}
          height={1008}
          loading="lazy"
          className="h-20 w-16 rounded-sm object-cover object-top"
        />
        <div className="text-[0.72rem]">
          <p className="font-semibold text-foreground">Camp Shirt Navy Stripe</p>
          <p className="mt-1 font-display text-lg text-primary">$55</p>
          <p className="text-muted-foreground">Bs calculados a tasa BCV del día</p>
        </div>
      </div>
      <div className="space-y-4 p-4 text-[0.72rem]">
        <div>
          <p className="eyebrow text-muted-foreground">Talla</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {Object.keys(stock).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={cn(
                  "rounded-sm border py-1.5 text-center transition-colors",
                  size === s
                    ? "border-primary bg-accent text-primary"
                    : "border-gold-line text-muted-foreground",
                )}
              >
                <span className="block font-semibold">{s}</span>
                <span className="text-[0.6rem]">{stock[s]} disp.</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow text-muted-foreground">Pago</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(
              [
                ["cashea", "Cashea · inicial"],
                ["c2p", "Pago Móvil C2P"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPay(id)}
                className={cn(
                  "rounded-sm border px-2 py-2 transition-colors",
                  pay === id
                    ? "border-primary bg-accent text-primary"
                    : "border-gold-line text-muted-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <span className="block rounded-sm bg-gold-gradient py-2.5 text-center font-semibold text-primary-foreground">
          Pagar talla {size}
        </span>
        <p className="flex items-center gap-1.5 text-[0.65rem] text-primary">
          <ShieldCheck className="h-3.5 w-3.5" /> Compra reportada a Meta vía CAPI
        </p>
      </div>
    </PhoneFrame>
  );
}

export function FlowTabs() {
  const [active, setActive] = useState<TabId>("actual");
  const data = steps[active];

  return (
    <section id="simulador" className="border-y border-gold-line bg-espresso-deep">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          index="02"
          eyebrow="Simulador de cierre"
          title={
            <>
              Del “respuesta al privado” <em className="font-normal text-primary">al cierre automatizado</em>
            </>
          }
          intro="Así compra hoy un cliente una Camp Shirt importada de HIRS, y así compraría en cada fase."
        />

        <div
          role="tablist"
          aria-label="Etapas del flujo de compra"
          className="mt-12 grid gap-2 sm:grid-cols-3"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active === t.id}
              onClick={() => setActive(t.id)}
              className={cn(
                "rounded-sm border px-5 py-4 text-left transition-all",
                active === t.id
                  ? "border-primary bg-accent shadow-gold"
                  : "border-gold-line hover:border-primary/50",
              )}
            >
              <span className={cn("eyebrow", active === t.id ? "text-primary" : "text-muted-foreground")}>
                {t.step}
              </span>
              <span className="mt-1 block text-sm font-semibold text-foreground">{t.label}</span>
            </button>
          ))}
        </div>

        <div key={active} role="tabpanel" className="mt-10 grid items-center gap-10 fade-up lg:grid-cols-[1fr_1.1fr]">
          <div>
            {active === "actual" && <MockActual />}
            {active === "fase1" && <MockFase1 />}
            {active === "fase2" && <MockFase2 />}
          </div>
          <div>
            <div className="flex flex-wrap gap-3">
              <span
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold",
                  active === "actual" ? "border-destructive text-destructive" : "border-primary text-primary",
                )}
              >
                {data.friction}
              </span>
              <span className="rounded-full border border-gold-line px-3 py-1 text-xs text-muted-foreground">
                {data.time}
              </span>
            </div>
            <ol className="mt-8 space-y-5">
              {data.items.map((item, i) => (
                <li key={item} className="flex gap-4">
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      active === "actual"
                        ? "border-gold-line text-muted-foreground"
                        : "border-primary bg-accent text-primary",
                    )}
                  >
                    {active === "actual" ? i + 1 : <Check className="h-4 w-4" />}
                  </span>
                  <p className="pt-1 text-base leading-relaxed text-foreground/90">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
