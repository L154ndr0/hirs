import { whatsappLink } from "@/lib/contact";
import { ArrowDown, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-model.jpg";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-16">
      <img
        src={heroImg}
        alt="Modelo con camisa camp shirt importada en tono espresso y dorado"
        width={1600}
        height={1008}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-hero-fade" />

      <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-24 sm:px-8 md:justify-center md:pb-24">
        <div className="max-w-2xl fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-line bg-accent px-4 py-1.5 text-[0.7rem] font-medium tracking-wide text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Auditoría de Conversión, Meta Ads y E-Commerce · Valencia, Carabobo
          </span>

          <p className="mt-8 font-brand text-sm tracking-[0.4em] text-primary/80">
            BRITISH STYLE IN VENEZUELA
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            Tu streetwear británico ya genera la demanda.{" "}
            <em className="font-normal text-primary">Ahora automatiza el cierre.</em>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hoja de ruta ejecutiva para convertir las decenas de consultas por publicación y la
            pauta activa en Instagram en pedidos cobrados al instante, sin depender del
            “respuesta al privado”.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <CalendarClock /> Agendar Diagnóstico Express (15 min)
              </a>
            </Button>
            <Button asChild variant="goldOutline" size="xl">
              <a href="#simulador">
                Explorar Simulador de Cierre <ArrowDown />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
