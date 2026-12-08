import { ChevronRight } from "lucide-react";
import { money, type Carga } from "@/lib/troncal-data";
import { fechaCorta, resumenCarga } from "@/lib/resumen-carga";

const COLUMNAS =
  "grid grid-cols-[minmax(0,1.15fr)_minmax(0,1.15fr)_minmax(0,1fr)_auto_2.75rem_0.75rem] items-center gap-x-2 px-2 sm:gap-x-4 sm:px-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,1fr)_7rem_4.5rem_1rem]";

/** Dense load list in a fixed-height panel with its own scroll; a row only opens the quick view. */
export function CompactLoadBoard({
  cargas,
  onAbrir,
}: {
  cargas: (Carga & { estado?: string })[];
  onAbrir: (c: Carga) => void;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card" data-testid="tablero-compacto">
      <div
        className={`${COLUMNAS} border-b border-border bg-surface py-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground sm:text-[11px]`}
        aria-hidden="true"
      >
        <span>Origen</span>
        <span>Destino</span>
        <span>Camión</span>
        <span className="text-right">Tarifa</span>
        <span className="text-right">Fecha</span>
        <span />
      </div>
      <ul
        className="h-[26rem] divide-y divide-border overflow-y-auto overscroll-contain"
        aria-label="Cargas disponibles"
        tabIndex={0}
      >
        {cargas.map((c) => {
          const completada = c.estado === "completada";
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onAbrir(c)}
                aria-label={`Ver detalle: ${c.origen} a ${c.destino}, ${c.carroceria}`}
                className={`${COLUMNAS} w-full py-2 text-left text-[11px] leading-tight text-foreground transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-hidden sm:text-xs`}
              >
                <span className="truncate font-semibold">{c.origen}</span>
                <span className="truncate font-semibold">{c.destino}</span>
                <span className="truncate text-muted-foreground">{c.carroceria}</span>
                <span className="text-right font-bold tabular-nums">
                  {money(resumenCarga(c).total, c.pais)}
                </span>
                <span className="text-right tabular-nums text-muted-foreground">
                  {completada ? "Tomada" : fechaCorta(c.fecha) || "—"}
                </span>
                <ChevronRight className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="border-t border-border bg-surface px-3 py-2 text-[11px] text-muted-foreground sm:px-4">
        {cargas.length} cargas · toca una fila para ver kilómetros, ganancia estimada, fecha y pago.
      </p>
    </div>
  );
}
