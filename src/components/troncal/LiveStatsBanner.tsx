import { useState } from "react";
import { cn } from "@/lib/utils";

const EQUIPOS = [
  { label: "Rampla / Sider", value: "Sider" },
  { label: "Plataforma", value: "Rampla Plana" },
  { label: "Frigorífico", value: "Thermo / Frigo" },
  { label: "Cama Baja", value: "Cama Baja" },
  { label: "Tolva", value: "Tolva" },
  { label: "Estanque", value: "Estanque" },
  { label: "Camión 3/4", value: "Camión 3/4" },
  { label: "Furgón", value: "Furgón" },
  { label: "Carga Parcial (LTL)", value: "Furgón" },
];

export function LiveStatsBanner({
  equipo,
  onEquipoChange,
}: {
  /** Promedio real $/km de los fletes publicados; 0 si aún no hay datos. */
  tarifaKm: number;
  equipo: string;
  onEquipoChange: (v: string) => void;
}) {
  const [elegido, setElegido] = useState<string | null>(null);

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Filtros rápidos por tipo de equipo
          </p>
          <div className="flex flex-wrap gap-2">
            {EQUIPOS.map((e) => {
              const activo =
                equipo === e.value &&
                (elegido ? elegido === e.label : EQUIPOS.find((x) => x.value === equipo)?.label === e.label);
              return (
                <button
                  key={e.label}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => {
                    setElegido(activo ? null : e.label);
                    onEquipoChange(activo ? "todas" : e.value);
                  }}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                    activo
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary hover:text-primary",
                  )}
                >
                  {e.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
