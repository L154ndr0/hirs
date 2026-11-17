import { useMemo, useState } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  LabelList,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Info } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
  BASE_INQUIRIES,
  BASE_TICKET,
  INQUIRY_RANGE,
  TICKET_RANGE,
  computeScenarios,
  formatUSD,
} from "@/lib/simulator";
import { SectionHeading } from "./SectionHeading";

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: ReturnType<typeof computeScenarios>[number] }[];
}) {
  const row = active && payload?.[0]?.payload;
  if (!row) return null;
  return (
    <div className="rounded-sm border border-gold-line bg-background px-4 py-3 text-xs text-foreground shadow-card">
      <p className="font-semibold text-primary">{row.label}</p>
      <p className="mt-1 text-muted-foreground">{row.description}</p>
      <p className="mt-2">
        {row.inquiries} consultas · {row.closeRatePct}% cierre · {row.orders} pedidos
      </p>
      <p>
        Ticket {formatUSD(row.ticket)} → <b>{formatUSD(row.revenue)} / mes</b>
      </p>
    </div>
  );
}

export function ImpactChart() {
  const [inquiries, setInquiries] = useState(BASE_INQUIRIES);
  const [ticket, setTicket] = useState(BASE_TICKET);
  const data = useMemo(() => computeScenarios(inquiries, ticket), [inquiries, ticket]);
  const [base, , fase2] = data;
  const gap = fase2.revenue - base.revenue;

  return (
    <section id="impacto" className="bg-bone text-bone-foreground">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHeading
          index="03"
          tone="light"
          eyebrow="Gráfica de impacto"
          title={
            <>
              Lo que vale eliminar la fricción del cierre
            </>
          }
          intro="Mueve los controles y mira cómo cambia la brecha entre el cierre manual actual y la estructura automatizada con Cashea."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_2fr]">
          {/* Controles */}
          <div className="flex flex-col gap-8 rounded-sm border border-bone-foreground/15 p-6 sm:p-8">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="inq" className="text-sm font-semibold">
                  Consultas e interesados mensuales
                </label>
                <span className="font-display text-2xl font-semibold">{inquiries}</span>
              </div>
              <Slider
                id="inq"
                className="mt-4"
                min={INQUIRY_RANGE.min}
                max={INQUIRY_RANGE.max}
                step={INQUIRY_RANGE.step}
                value={[inquiries]}
                onValueChange={([v]) => v !== undefined && setInquiries(v)}
                aria-label="Consultas e interesados mensuales"
              />
              <div className="mt-2 flex justify-between text-xs text-bone-muted">
                <span>{INQUIRY_RANGE.min}</span>
                <span>{INQUIRY_RANGE.max.toLocaleString("es-VE")}</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="ticket" className="text-sm font-semibold">
                  Ticket promedio por prenda ($)
                </label>
                <span className="font-display text-2xl font-semibold">{formatUSD(ticket)}</span>
              </div>
              <Slider
                id="ticket"
                className="mt-4"
                min={TICKET_RANGE.min}
                max={TICKET_RANGE.max}
                step={TICKET_RANGE.step}
                value={[ticket]}
                onValueChange={([v]) => v !== undefined && setTicket(v)}
                aria-label="Ticket promedio por prenda en dólares"
              />
              <div className="mt-2 flex justify-between text-xs text-bone-muted">
                <span>${TICKET_RANGE.min}</span>
                <span>${TICKET_RANGE.max}</span>
              </div>
            </div>

            <div className="rounded-sm bg-background p-6 text-foreground">
              <p className="eyebrow text-primary">Brecha mensual recuperable</p>
              <p className="mt-2 font-display text-4xl font-semibold text-primary sm:text-5xl">
                +{formatUSD(gap)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {formatUSD(base.revenue)} con cierre manual vs {formatUSD(fase2.revenue)} con la
                estructura automatizada.
              </p>
            </div>
          </div>

          {/* Gráfica */}
          <div className="rounded-sm border border-bone-foreground/15 p-4 sm:p-6">
            <div className="h-[22rem] w-full sm:h-[26rem]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data} margin={{ top: 28, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="var(--bone-muted)" strokeOpacity={0.2} />
                  <XAxis
                    dataKey="short"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--bone-foreground)", fontSize: 12, fontWeight: 600 }}
                  />
                  <YAxis
                    yAxisId="usd"
                    tickLine={false}
                    axisLine={false}
                    width={56}
                    tick={{ fill: "var(--bone-muted)", fontSize: 11 }}
                    tickFormatter={(v: number) => (v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`)}
                  />
                  <YAxis
                    yAxisId="pct"
                    orientation="right"
                    tickLine={false}
                    axisLine={false}
                    width={36}
                    domain={[0, 30]}
                    tick={{ fill: "var(--bone-muted)", fontSize: 11 }}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--bone-foreground)", fillOpacity: 0.04 }} />
                  <Legend
                    verticalAlign="bottom"
                    wrapperStyle={{ fontSize: 12, color: "var(--bone-foreground)", paddingTop: 12 }}
                  />
                  <Bar
                    yAxisId="usd"
                    dataKey="revenue"
                    name="Ventas mensuales proyectadas (USD)"
                    fill="var(--champagne)"
                    radius={[2, 2, 0, 0]}
                    maxBarSize={88}
                  >
                    <LabelList
                      dataKey="revenue"
                      position="top"
                      formatter={(v: number) => formatUSD(v)}
                      style={{ fill: "var(--bone-foreground)", fontSize: 12, fontWeight: 700 }}
                    />
                  </Bar>
                  <Line
                    yAxisId="pct"
                    type="monotone"
                    dataKey="closeRatePct"
                    name="Tasa de cierre (%)"
                    stroke="var(--navy)"
                    strokeWidth={3}
                    dot={{ r: 5, fill: "var(--navy)", strokeWidth: 0 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Escenarios */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {data.map((s, i) => (
            <div
              key={s.id}
              className={cn(
                "rounded-sm border p-6",
                i === 2 ? "border-transparent bg-navy text-navy-foreground" : "border-bone-foreground/15",
              )}
            >
              <p className={cn("eyebrow", i === 2 ? "text-primary" : "text-bone-muted")}>{s.label}</p>
              <p className={cn("mt-1 text-sm", i === 2 ? "text-navy-foreground/75" : "text-bone-muted")}>
                {s.description}
              </p>
              <p className="mt-4 font-display text-3xl font-semibold">{formatUSD(s.revenue)}<span className="text-base font-normal opacity-60"> /mes</span></p>
              <p className={cn("mt-2 text-sm", i === 2 ? "text-navy-foreground/75" : "text-bone-muted")}>
                {s.inquiries} consultas · {s.closeRatePct}% cierre · {s.orders} pedidos · ticket {formatUSD(s.ticket)}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-2 text-sm text-bone-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          Escenario ilustrativo editable basado en la eliminación de fricciones de cierre y
          habilitación de pagos locales (no representa facturación interna privada de HIRS).
        </p>
      </div>
    </section>
  );
}
