import { costoCombustible, type Carga } from "./troncal-data";
import { margenOperativo, peajesEstimados } from "./rentabilidad";

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "2026-12-14" -> "14 dic 2026" (or "14 dic"); parsed by hand so the day never shifts with the time zone. */
export function fechaCorta(iso: string, conAnio = false) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return "";
  const mes = MESES[Number(m[2]) - 1];
  if (!mes) return "";
  return `${Number(m[3])} ${mes}${conAnio ? ` ${m[1]}` : ""}`;
}

/** Estimated payment date: the job date plus the days named in the payment term; cash on delivery pays on the job date. */
export function fechaPagoEstimada(fechaTrabajo: string, diasPago: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(fechaTrabajo);
  if (!m) return "";
  const dias = /(\d+)\s*d[ií]as/i.exec(diasPago);
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  d.setUTCDate(d.getUTCDate() + (dias ? Number(dias[1]) : 0));
  return d.toISOString().slice(0, 10);
}

/** The figures the quick view shows; same fuel and toll references as the load card. */
export function resumenCarga(c: Pick<Carga, "km" | "valorKm" | "pais" | "carroceria">) {
  const total = c.km * c.valorKm;
  const diesel = costoCombustible(c.km, c.pais).costo;
  const peajes = c.pais === "CL" ? peajesEstimados(c.km, c.carroceria).total : 0;
  return { total, ganancia: margenOperativo(total, diesel, peajes, c.km).neto };
}
