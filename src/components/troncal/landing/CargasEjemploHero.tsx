import { useRef } from "react";
import { ArrowLeft, ArrowRight, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

// Public presentation of the requested fictional loads; no account or contact data.
const EJEMPLOS = [
  { empresa: "Logística Ñuble Express SpA", origen: "Santiago", destino: "Concepción", equipo: "Sider", km: 500, valorKm: 1250, completada: false },
  { empresa: "Combustibles Cachapoal SpA", origen: "Rancagua", destino: "Chillán", equipo: "Estanque", km: 315, valorKm: 1400, completada: false },
  { empresa: "Granos Araucanía Ltda.", origen: "Temuco", destino: "Santiago", equipo: "Tolva", km: 680, valorKm: 1200, completada: false },
  { empresa: "Montajes Laja SpA", origen: "Los Ángeles", destino: "Puerto Montt", equipo: "Cama Baja", km: 500, valorKm: 1600, completada: false },
  { empresa: "Frigorífico Itata SpA", origen: "Chillán", destino: "Santiago", equipo: "Frigorífico", km: 400, valorKm: 1450, completada: false },
  { empresa: "Aceros Pacífico Sur SpA", origen: "Concepción", destino: "Temuco", equipo: "Rampla Plana", km: 290, valorKm: 1250, completada: false },
  { empresa: "Agrícola Valle Maule Ltda.", origen: "Talca", destino: "Concepción", equipo: "Sider", km: 250, valorKm: 1300, completada: false },
  { empresa: "Distribuidora Cordillera SpA", origen: "Santiago", destino: "Rancagua", equipo: "Furgón", km: 87, valorKm: 1500, completada: false },
  { empresa: "Comercial Lontué SpA", origen: "Santiago", destino: "Talca", equipo: "Furgón", km: 255, valorKm: 1400, completada: true },
  { empresa: "Pesquera Reloncaví Ltda.", origen: "Puerto Montt", destino: "Santiago", equipo: "Frigorífico", km: 1030, valorKm: 1350, completada: true },
  { empresa: "Comercial Andes Sur SpA", origen: "Santiago", destino: "Antofagasta", equipo: "Tolva", km: 1360, valorKm: 1200, completada: false },
  { empresa: "Maderas del Biobío Ltda.", origen: "Los Ángeles", destino: "Santiago", equipo: "Rampla Plana", km: 510, valorKm: 1200, completada: false },
];

export function CargasEjemploHero() {
  const lista = useRef<HTMLUListElement>(null);
  const mover = (direccion: number) => {
    const elemento = lista.current;
    if (!elemento) return;
    elemento.scrollBy({ left: direccion * elemento.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <div className="mt-8 text-left" aria-labelledby="cargas-ejemplo-titulo">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="cargas-ejemplo-titulo" className="text-base font-bold text-foreground">Cargas de ejemplo</h2>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="icon" aria-label="Cargas anteriores" title="Cargas anteriores" onClick={() => mover(-1)}><ArrowLeft className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon" aria-label="Más cargas de ejemplo" title="Más cargas de ejemplo" onClick={() => mover(1)}><ArrowRight className="h-4 w-4" /></Button>
        </div>
      </div>
      <ul ref={lista} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3" aria-label="Cargas de ejemplo en Chile">
        {EJEMPLOS.map((carga) => (
          <li key={carga.empresa} className="w-[85%] shrink-0 snap-start rounded-lg border border-border bg-card p-4 sm:w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-1.5rem)/3)]">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-primary">Ejemplo</span>
              <span className="text-muted-foreground">{carga.completada ? "Completada" : "Disponible"}</span>
            </div>
            <p className="mt-3 text-base font-bold text-foreground">{carga.origen} → {carga.destino}</p>
            <p className="mt-1 min-h-10 text-xs text-muted-foreground">{carga.empresa}</p>
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground"><Truck className="h-4 w-4 shrink-0 text-primary" />{carga.equipo} · {carga.km.toLocaleString("es-CL")} km</p>
            <div className="mt-3 border-t border-border pt-3">
              <p className="text-lg font-extrabold text-foreground">${(carga.km * carga.valorKm).toLocaleString("es-CL")}</p>
              <p className="text-xs text-muted-foreground">${carga.valorKm.toLocaleString("es-CL")}/km · Sin comisión</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}