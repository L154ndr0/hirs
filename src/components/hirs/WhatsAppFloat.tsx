import { whatsappLink } from "@/lib/contact";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hola Lisandro, te escribo de HIRS Clothing por el diagnóstico estratégico.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full border border-primary/60 bg-background text-primary shadow-gold transition-transform hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
