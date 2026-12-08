import { describe, expect, it } from "vitest";
import { fechaCorta, fechaPagoEstimada, resumenCarga } from "./resumen-carga";

describe("resumen de carga", () => {
  it("el día de pago suma los días del plazo a la fecha del trabajo", () => {
    expect(fechaPagoEstimada("2026-12-14", "Pago a 30 días")).toBe("2027-01-13");
    expect(fechaPagoEstimada("2026-12-14", "Pago a 15 días")).toBe("2026-12-29");
  });
  it("contra entrega se paga el mismo día del trabajo", () => {
    expect(fechaPagoEstimada("2026-12-14", "Contra entrega")).toBe("2026-12-14");
  });
  it("la ganancia estimada es la tarifa menos diésel y peajes", () => {
    const r = resumenCarga({ km: 500, valorKm: 1250, pais: "CL", carroceria: "Sider" });
    expect(r.total).toBe(625000);
    expect(r.ganancia).toBeGreaterThan(0);
    expect(r.ganancia).toBeLessThan(r.total);
  });
  it("muestra la fecha sin correrse de día", () => {
    expect(fechaCorta("2026-12-01", true)).toBe("1 dic 2026");
  });
});
