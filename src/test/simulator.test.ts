import { describe, expect, it } from "vitest";
import { computeScenarios, revenueGap } from "@/lib/simulator";
import { buildBookingMessage, whatsappLink } from "@/lib/contact";

describe("Simulador de cierre HIRS", () => {
  const [base, fase1, fase2] = computeScenarios(300, 45);

  it("Escenario Base: 300 consultas al 12% = 36 pedidos y $1.620", () => {
    expect(base.orders).toBe(36);
    expect(base.revenue).toBe(1620);
  });

  it("Fase 1: 450 consultas al 20% con ticket $48 = 90 pedidos y $4.320", () => {
    expect(fase1.inquiries).toBe(450);
    expect(fase1.orders).toBe(90);
    expect(fase1.ticket).toBe(48);
    expect(fase1.revenue).toBe(4320);
  });

  it("Fase 2: 700 intentos al 26% con ticket $55 = 182 pedidos y $10.010", () => {
    expect(fase2.inquiries).toBe(700);
    expect(fase2.orders).toBe(182);
    expect(fase2.ticket).toBe(55);
    expect(fase2.revenue).toBe(10010);
  });

  it("la brecha crece al subir las consultas", () => {
    expect(revenueGap(300, 45)).toBe(8390);
    expect(revenueGap(1000, 45)).toBeGreaterThan(revenueGap(300, 45));
  });
});

describe("Cita por WhatsApp", () => {
  it("abre el número +58 416-3459337 con el día y bloque elegidos", () => {
    const url = whatsappLink(buildBookingMessage("Jueves", "Tarde"));
    expect(url.startsWith("https://wa.me/584163459337?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toContain("Jueves");
    expect(text).toContain("tarde");
    expect(text).toContain("HIRS Clothing");
  });
});
