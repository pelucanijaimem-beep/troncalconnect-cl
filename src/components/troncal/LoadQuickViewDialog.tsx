import type { ReactNode } from "react";
import { CalendarDays, Milestone, Wallet, Banknote } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { money, type Carga } from "@/lib/troncal-data";
import { fechaCorta, fechaPagoEstimada, resumenCarga } from "@/lib/resumen-carga";

function Dato({ icono, titulo, valor, nota }: { icono: ReactNode; titulo: string; valor: string; nota?: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {icono}
        {titulo}
      </p>
      <p className="mt-1 text-base font-extrabold text-foreground">{valor}</p>
      {nota && <p className="mt-0.5 text-xs text-muted-foreground">{nota}</p>}
    </div>
  );
}

/** Read-only summary of one load; any action is passed in by the page, which keeps the session gate. */
export function LoadQuickViewDialog({
  carga,
  onClose,
  children,
}: {
  carga: Carga | null;
  onClose: () => void;
  children?: ReactNode;
}) {
  if (!carga) return null;
  const { total, ganancia } = resumenCarga(carga);
  const plazo = carga.diasPago ?? "Pago a 30 días";
  const pago = carga.fecha ? fechaPagoEstimada(carga.fechaEntrega || carga.fecha, plazo) : "";
  return (
    <Dialog open onOpenChange={(abierto) => !abierto && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {carga.origen} → {carga.destino}
          </DialogTitle>
          <DialogDescription>
            {carga.carroceria}
            {carga.toneladas > 0 ? ` · ${carga.toneladas} t` : ""} · Tarifa {money(total, carga.pais)}
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-2">
          <Dato
            icono={<Milestone className="h-3.5 w-3.5 text-primary" />}
            titulo="Kilómetros del viaje"
            valor={`${carga.km.toLocaleString("es-CL")} km`}
            nota={`${money(carga.valorKm, carga.pais)} por km`}
          />
          <Dato
            icono={<Wallet className="h-3.5 w-3.5 text-primary" />}
            titulo="Ganancia estimada"
            valor={money(ganancia, carga.pais)}
            nota="Tarifa menos diésel y peajes de referencia"
          />
          <Dato
            icono={<CalendarDays className="h-3.5 w-3.5 text-primary" />}
            titulo="Fecha del trabajo"
            valor={fechaCorta(carga.fecha, true) || "Por confirmar"}
            {...(carga.horaRetiro ? { nota: `Retiro ${carga.horaRetiro}` } : {})}
          />
          <Dato
            icono={<Banknote className="h-3.5 w-3.5 text-primary" />}
            titulo="Día de pago"
            valor={pago ? fechaCorta(pago, true) : plazo}
            {...(pago ? { nota: plazo } : {})}
          />
        </div>
        {children}
      </DialogContent>
    </Dialog>
  );
}
