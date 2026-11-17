import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BLOCKS,
  DAYS,
  EMAIL,
  WHATSAPP_DISPLAY,
  buildBookingMessage,
  emailLink,
  whatsappLink,
  type Block,
  type Day,
} from "@/lib/contact";
import { WhatsAppIcon } from "./WhatsAppIcon";

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "rounded-sm border px-4 py-2.5 text-sm font-medium transition-colors",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-gold-line text-foreground/80 hover:border-primary/60",
      )}
    >
      {children}
    </button>
  );
}

export function Booking() {
  const [day, setDay] = useState<Day>("Martes");
  const [block, setBlock] = useState<Block>("Mañana");
  const message = buildBookingMessage(day, block);

  return (
    <section id="agenda" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl rounded-sm border border-primary bg-background p-7 shadow-gold sm:p-12 lg:p-16">
        <p className="eyebrow flex items-center gap-3 text-primary">
          <span className="font-brand text-base tracking-normal">05</span>
          <span className="h-px w-10 bg-primary/50" />
          Diagnóstico Express · 15 min
        </p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          Revisemos tu campaña activa y tu próximo drop en 15 minutos
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Te muestro en vivo cómo automatizar las consultas de precio en tus publicaciones actuales
          y estructurar tu catálogo para vender con Pago Móvil y Cashea en Valencia y toda
          Venezuela.
        </p>

        <div className="gold-rule my-10" />

        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div>
            <p className="eyebrow text-muted-foreground">Día</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {DAYS.map((d) => (
                <Chip key={d} selected={day === d} onClick={() => setDay(d)}>
                  {d}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Bloque</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {BLOCKS.map((b) => (
                <Chip key={b} selected={block === b} onClick={() => setBlock(b)}>
                  {b}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-sm border border-gold-line bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          <p className="eyebrow mb-2 text-primary">Mensaje que se enviará</p>
          {message}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gold" size="xl">
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-5 w-5" /> Agendar Cita por WhatsApp
            </a>
          </Button>
          <Button asChild variant="goldOutline" size="xl">
            <a href={emailLink()}>
              <Mail /> Solicitar Propuesta por Correo
            </a>
          </Button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-sm border border-gold-line p-5 transition-colors hover:border-primary"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="eyebrow block text-muted-foreground">WhatsApp / Teléfono</span>
              <span className="mt-1 block text-lg font-semibold text-foreground group-hover:text-primary">
                {WHATSAPP_DISPLAY}
              </span>
            </span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center gap-4 rounded-sm border border-gold-line p-5 transition-colors hover:border-primary"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="eyebrow block text-muted-foreground">Correo electrónico</span>
              <span className="mt-1 block truncate text-lg font-semibold text-foreground group-hover:text-primary">
                {EMAIL}
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
