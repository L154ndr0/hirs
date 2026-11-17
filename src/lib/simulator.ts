// Scenario model for the HIRS closing simulator.
// Base reference: 300 consultas/mes y ticket de $45. Las fases escalan desde esa base.
export const BASE_INQUIRIES = 300;
export const BASE_TICKET = 45;

export const INQUIRY_RANGE = { min: 150, max: 1000, step: 10 } as const;
export const TICKET_RANGE = { min: 30, max: 85, step: 1 } as const;

export type ScenarioId = "base" | "fase1" | "fase2";

interface ScenarioDef {
  id: ScenarioId;
  label: string;
  short: string;
  description: string;
  volumeFactor: number; // multiplica las consultas base
  closeRate: number; // tasa de cierre (0-1)
  ticketFactor: number; // multiplica el ticket base
}

export const SCENARIOS: readonly [ScenarioDef, ScenarioDef, ScenarioDef] = [
  {
    id: "base",
    label: "Escenario Base",
    short: "Base actual",
    description: "Cierre manual + Boost Post + Link-in-Bio",
    volumeFactor: 1,
    closeRate: 0.12,
    ticketFactor: 1,
  },
  {
    id: "fase1",
    label: "Fase 1",
    short: "Fase 1",
    description: "Ads Manager + Automatización DM oficial + Catálogo ordenado",
    volumeFactor: 450 / 300,
    closeRate: 0.2,
    ticketFactor: 48 / 45,
  },
  {
    id: "fase2",
    label: "Fase 2",
    short: "Fase 2",
    description: "WooCommerce propio + Tasa BCV + Pago Móvil C2P + Cashea + CAPI",
    volumeFactor: 700 / 300,
    closeRate: 0.26,
    ticketFactor: 55 / 45,
  },
];

export interface ScenarioResult {
  id: ScenarioId;
  label: string;
  short: string;
  description: string;
  inquiries: number;
  closeRatePct: number;
  orders: number;
  ticket: number;
  revenue: number;
}

function computeScenario(s: ScenarioDef, inquiries: number, ticket: number): ScenarioResult {
  const q = Math.round(inquiries * s.volumeFactor);
  const orders = Math.round(q * s.closeRate);
  const t = Math.round(ticket * s.ticketFactor);
  return {
    id: s.id,
    label: s.label,
    short: s.short,
    description: s.description,
    inquiries: q,
    closeRatePct: Math.round(s.closeRate * 100),
    orders,
    ticket: t,
    revenue: orders * t,
  };
}

export type ScenarioTuple = [base: ScenarioResult, fase1: ScenarioResult, fase2: ScenarioResult];

export function computeScenarios(inquiries: number, ticket: number): ScenarioTuple {
  const [base, fase1, fase2] = SCENARIOS;
  return [
    computeScenario(base, inquiries, ticket),
    computeScenario(fase1, inquiries, ticket),
    computeScenario(fase2, inquiries, ticket),
  ];
}

/** Brecha mensual entre el cierre manual actual y la estructura automatizada (Fase 2). */
export function revenueGap(inquiries: number, ticket: number): number {
  const [base, , fase2] = computeScenarios(inquiries, ticket);
  return fase2.revenue - base.revenue;
}

export function formatUSD(n: number): string {
  return "$" + n.toLocaleString("es-VE", { maximumFractionDigits: 0 });
}
