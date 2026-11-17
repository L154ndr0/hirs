export const WHATSAPP_NUMBER = "584163459337";
export const WHATSAPP_DISPLAY = "+58 416-3459337";
export const EMAIL = "lisandroam35@gmail.com";

export const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"] as const;
export const BLOCKS = ["Mañana", "Tarde"] as const;
export type Day = (typeof DAYS)[number];
export type Block = (typeof BLOCKS)[number];

export function buildBookingMessage(day: Day, block: Block): string {
  return `Hola Lisandro, te escribo de HIRS Clothing (@hirscloth). Vi el diagnóstico estratégico y quiero agendar el Diagnóstico Express de 15 minutos el ${day} en la ${block.toLowerCase()} para revisar nuestra campaña activa y el próximo drop.`;
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function emailLink(): string {
  const subject = "Propuesta de crecimiento — HIRS Clothing";
  const body =
    "Hola Lisandro, me gustaría recibir la propuesta completa de crecimiento para HIRS Clothing.";
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
