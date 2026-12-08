import {
  ArrowRight,
  Ban,
  Fuel,
  Milestone,
  Star,
  Wallet,
  CalendarDays,
  CheckCircle2,
  Package,
  Lock,
  EyeOff,
  MessageCircle,
  PlayCircle,
  Send,

  Satellite,
  ShieldCheck,
  Flag,
  MoreVertical,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { costoCombustible, labelTipoCarga, money, type Carga } from "@/lib/troncal-data";
import {
  alternarFavorito,
  bloquearEmpresa,
  useTableroPrefs,
} from "@/lib/use-tablero-prefs";
import type { Viaje } from "@/lib/use-trip-tracking";
import type { Rol } from "./RoleSwitcher";
import { CompanyTrustBadge } from "./CompanyTrustBadge";
import { NetMarginPanel } from "./NetMarginPanel";
import { margenOperativo, peajesEstimados } from "@/lib/rentabilidad";
import { RatingSummary } from "./StarRating";
import { useVerificacion } from "@/lib/use-verificacion";
import { reputacionDe, useReputacion } from "@/lib/use-calificaciones";
import { PublisherBadge, RouteRateInfo } from "./RouteRateInfo";

export function LoadCard({
  carga,
  rol,
  viaje,
  onDetalles,
  onContactar,
  onIniciar,
  onFinalizar,
  onRastrear,
  onVerViaje,
  onPostular,
  onReportar,
  onReportarEmpresa,
  yaPostulada = false,
  accesoContacto = false,
  onRequiereSesion,
}: {
  carga: Carga;
  rol: Rol;
  viaje: Viaje;
  onDetalles: (c: Carga) => void;
  onContactar: (c: Carga) => void;
  onIniciar: (c: Carga) => void;
  onFinalizar: (c: Carga) => void;
  onRastrear: (c: Carga) => void;
  onVerViaje: (c: Carga) => void;
  onPostular?: (c: Carga) => void;
  onReportar?: (c: Carga) => void;
  onReportarEmpresa?: (c: Carga) => void;
  yaPostulada?: boolean;
  /** true solo para usuarios con plan Pro activo: habilita datos de contacto. */
  accesoContacto?: boolean;
  /** Visitante sin cuenta: guardar y bloquear piden iniciar sesión en vez de actuar. */
  onRequiereSesion?: () => void;
}) {
  const verificacion = useVerificacion(carga.empresa);
  const reputacion = useReputacion();
  const { promedio, total: totalEval } = reputacionDe(reputacion, carga.userId);
  const montoTotal = carga.km * carga.valorKm;
  const enRuta = viaje.estado === "en_ruta";
  const entregada = viaje.estado === "entregada";
  const esPrivada = carga.visibilidad === "privada";
  const prefs = useTableroPrefs();
  const esFavorita = prefs.favoritos.includes(carga.id);
  const diesel = costoCombustible(carga.km, carga.pais);
  const esChile = carga.pais === "CL";
  const peajes = peajesEstimados(carga.km, carga.carroceria);
  const margen = margenOperativo(montoTotal, diesel.costo, esChile ? peajes.total : 0, carga.km);
  const plazoPago = carga.diasPago ?? "Pago a 30 días";
  const empresaVerificada = verificacion.estado === "verificado";



  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-card transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="flex flex-wrap items-center gap-x-2 text-base font-bold text-foreground sm:text-lg">
            <span>{carga.origen}</span>
            <ArrowRight className="h-4 w-4 text-primary" />
            <span>{carga.destino}</span>
            <span className="text-sm font-medium text-muted-foreground">({carga.km} km)</span>
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Package className="h-4 w-4" />
              {carga.carroceria} · {carga.toneladas} Toneladas
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-4 w-4" />
              Retiro {new Date(carga.fecha + "T00:00:00").toLocaleDateString("es-CL")}
              {carga.horaRetiro ? ` · ${carga.horaRetiro} hrs` : ""}
              {carga.fechaEntrega
                ? ` · Entrega ${new Date(carga.fechaEntrega + "T00:00:00").toLocaleDateString("es-CL")}`
                : ""}
            </span>
          </p>
        </div>

        <div className="flex items-start gap-2 text-left sm:text-right">
          <div>
            <p className="text-xl font-extrabold text-primary">
              {money(carga.valorKm, carga.pais)} / km
            </p>
            <p className="text-sm font-semibold text-foreground">
              Total: {money(montoTotal, carga.pais)}
            </p>
          </div>
          <button
            type="button"
            aria-label={esFavorita ? "Quitar de favoritos" : "Guardar en favoritos"}
            aria-pressed={esFavorita}
            title={esFavorita ? "Quitar de favoritos" : "Guardar en favoritos"}
            onClick={() => (onRequiereSesion ? onRequiereSesion() : void alternarFavorito(carga.id))}
            className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Star className={`h-4 w-4 ${esFavorita ? "fill-primary text-primary" : ""}`} />
          </button>
          {(rol === "camionero" || onReportar) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Más acciones"
                  title="Más acciones"
                  className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {rol === "camionero" &&
                  (accesoContacto ? (
                    <DropdownMenuItem onSelect={() => onContactar(carga)}>
                      <MessageCircle className="h-4 w-4" /> Contactar
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem asChild>
                      <Link to="/planes">
                        <Lock className="h-4 w-4" /> Contactar (Requiere Plan Pro)
                      </Link>
                    </DropdownMenuItem>
                  ))}
                {onReportar && (
                  <DropdownMenuItem onSelect={() => onReportar(carga)}>
                    <Flag className="h-4 w-4" /> Reportar publicación
                  </DropdownMenuItem>
                )}
                {onReportarEmpresa && (
                  <DropdownMenuItem onSelect={() => onReportarEmpresa(carga)}>
                    <Flag className="h-4 w-4" /> Reportar esta empresa
                  </DropdownMenuItem>
                )}
                {rol === "camionero" && (
                  <DropdownMenuItem onSelect={() => (onRequiereSesion ? onRequiereSesion() : void bloquearEmpresa(carga))}>
                    <Ban className="h-4 w-4" /> Bloquear esta empresa
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        {!empresaVerificada && (
          <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-1 font-semibold text-foreground">
            <Wallet className="h-3.5 w-3.5 text-primary" /> {plazoPago}
          </span>
        )}
        <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-1 font-semibold text-muted-foreground">
          <Fuel className="h-3.5 w-3.5" /> Diésel estimado: {money(diesel.costo, carga.pais)}
        </span>
        {esChile && (
          <span
            className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-1 font-semibold text-muted-foreground"
            title={`${peajes.plazas} plaza(s) troncal(es) · ${peajes.categoria === "2_ejes" ? "camión de 2 ejes" : "camión de más de 2 ejes"}`}
          >
            <Milestone className="h-3.5 w-3.5" /> Peajes estimados (Ruta 5): {money(peajes.total, carga.pais)}
          </span>
        )}
        {carga.tipoCarga && carga.tipoCarga !== "general" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 font-semibold text-primary">
            {labelTipoCarga(carga.tipoCarga)}
          </span>
        )}
        <RouteRateInfo origen={carga.origen} destino={carga.destino} pais={carga.pais} />
      </div>

      {esChile && carga.km > 0 && <NetMarginPanel neto={margen.neto} porKm={margen.porKm} />}

      {(enRuta || entregada) && (
        <div className="mt-3">
          {enRuta ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              En Ruta - GPS Activo · {Math.round(viaje.avance * 100)}%
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-xs font-bold text-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Entregado y Conforme
            </span>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
        <span className="text-sm font-medium text-foreground">
          {accesoContacto ? (
            carga.empresa
          ) : (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Lock className="h-3.5 w-3.5" /> Empresa reservada
            </span>
          )}
        </span>
        <CompanyTrustBadge estado={verificacion.estado} asegurado={verificacion.asegurado} plazoPago={plazoPago} />
        <PublisherBadge tipo={carga.tipoPublicador} />
        <RatingSummary promedio={promedio} total={totalEval} />
        {carga.soloVerificados && (
          <span className="inline-flex items-center gap-1 rounded-full bg-trust-soft px-2 py-0.5 text-xs font-semibold text-trust">
            <ShieldCheck className="h-3.5 w-3.5" /> Exclusiva para verificados
          </span>
        )}
        {esPrivada && (
          <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-muted-foreground">
            <EyeOff className="h-3.5 w-3.5" /> Solo por invitación
          </span>
        )}
        <div className="ml-auto flex w-full flex-wrap gap-2 sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => onDetalles(carga)}>
            Ver Detalles
          </Button>

          {rol === "camionero" ? (
            <>
              {onPostular && !enRuta && !entregada && (
                <Button
                  className="flex-1 sm:flex-none"
                  disabled={yaPostulada}
                  onClick={() => onPostular(carga)}
                >
                  <Send className="h-4 w-4" /> {yaPostulada ? "Postulación enviada" : "Postular"}
                </Button>
              )}

              {/* Iniciar Viaje solo aparece cuando el transportista ya postuló a esta carga. */}
              {yaPostulada && !enRuta && !entregada && (
                <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => onIniciar(carga)}>
                  <PlayCircle className="h-4 w-4" /> Iniciar Viaje
                </Button>
              )}
              {enRuta && (
                <>
                  <Button className="flex-1 sm:flex-none" onClick={() => onVerViaje(carga)}>
                    <Satellite className="h-4 w-4" /> Ver Viaje Activo
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 sm:flex-none"
                    onClick={() => onFinalizar(carga)}
                  >
                    <CheckCircle2 className="h-4 w-4" /> Confirmar Entrega
                  </Button>
                </>
              )}
            </>
          ) : (
            <Button
              className="flex-1 sm:flex-none"
              variant={enRuta ? "default" : "outline"}
              onClick={() => onRastrear(carga)}
            >
              <Satellite className="h-4 w-4" /> Rastrear Carga
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
