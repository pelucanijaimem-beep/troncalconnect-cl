import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { PackagePlus, Search, Star, Truck, Ban, Radio, BellRing, Sparkles } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/troncal/Header";
import { TopSupportBar } from "@/components/troncal/TopSupportBar";
import { Hero } from "@/components/troncal/Hero";
import { CargasEjemploHero } from "@/components/troncal/landing/CargasEjemploHero";
import { QuickQuote } from "@/components/troncal/landing/QuickQuote";
import { DemoEnAccion } from "@/components/troncal/landing/DemoEnAccion";
import { SafetyProof } from "@/components/troncal/landing/SafetyProof";
import { CORREDORES } from "@/lib/corredores";
import type { BorradorFlete } from "@/lib/cotizador";
import { LiveStatsBanner } from "@/components/troncal/LiveStatsBanner";
import { SolutionsSection } from "@/components/troncal/SolutionsSection";
import { BenefitsGrid } from "@/components/troncal/BenefitsGrid";
import { FaqSection } from "@/components/troncal/FaqSection";
import { PricingPlans } from "@/components/troncal/PricingPlans";
import { RoleSwitcher, type Rol } from "@/components/troncal/RoleSwitcher";
import { SearchFilters, type Filtros } from "@/components/troncal/SearchFilters";
import { EquipmentPills } from "@/components/troncal/EquipmentPills";
import { LoadCard } from "@/components/troncal/LoadCard";
import { CompactLoadBoard } from "@/components/troncal/CompactLoadBoard";
import { LoadQuickViewDialog } from "@/components/troncal/LoadQuickViewDialog";
import { LoadMatchingDialog } from "@/components/troncal/LoadMatchingDialog";
import { PublicationQuotaNotice } from "@/components/troncal/PublicationQuotaNotice";
import { TruckCard } from "@/components/troncal/TruckCard";
import { AuthDialog } from "@/components/troncal/AuthDialog";
import { CompletarPerfilGoogleDialog } from "@/components/troncal/CompletarPerfilGoogleDialog";
import { PostTruckDialog } from "@/components/troncal/PostTruckDialog";
import { PostLoadDialog } from "@/components/troncal/PostLoadDialog";
import { LoadDetailsDialog } from "@/components/troncal/LoadDetailsDialog";
import { PostularDialog } from "@/components/troncal/PostularDialog";
import { TrackingDialog } from "@/components/troncal/TrackingDialog";
import { DriverTripDialog } from "@/components/troncal/DriverTripDialog";
import { AvailabilityPanel } from "@/components/troncal/AvailabilityPanel";
import { ContactDialog, type Contacto } from "@/components/troncal/ContactDialog";
import { ContactSupportDialog } from "@/components/troncal/ContactSupportDialog";
import type { TipoContacto } from "@/lib/contacto-schema";
import { TermsDialog } from "@/components/troncal/TermsDialog";
import { TrustProfileCard } from "@/components/troncal/TrustProfileCard";
import { PendingRatingsCard } from "@/components/troncal/PendingRatingsCard";
import { PushAlertBanner } from "@/components/troncal/PushAlertBanner";
import { GpsPendienteBanner } from "@/components/troncal/GpsPendienteBanner";
import { refrescarCalificaciones, useCalificacionesPendientes } from "@/lib/use-calificaciones";
import { CompareLoadsDialog } from "@/components/troncal/CompareLoadsDialog";
import { EntregaCodigoDialog } from "@/components/troncal/EntregaCodigoDialog";
import { iniciarViajeEntrega } from "@/lib/use-entrega-codigo";
import {
  desbloquearEmpresa,
  desbloquearEmpresaCuenta,
  esCargaBloqueada,
  useSincronizarBloqueos,
  useSincronizarFavoritos,
  useTableroPrefs,
} from "@/lib/use-tablero-prefs";
import { ReportDialog, type ObjetoReporte } from "@/components/troncal/ReportDialog";
import { VerificationDialog } from "@/components/troncal/VerificationDialog";
import {
  RatingDialog,
  type EvaluacionPendiente,
} from "@/components/troncal/RatingDialog";
import { getVerificacionDe, useInsignias, useVerificaciones } from "@/lib/use-verificacion";
import { usePublicaciones } from "@/lib/use-publicaciones";
import {
  postularACarga,
  useCargas,
  useMisPostulaciones,
} from "@/lib/use-cargas";
import { cerrarSesion, useSesion } from "@/lib/use-session";
import { AlertPrefsDialog } from "@/components/troncal/AlertPrefsDialog";
import { NotificationsBell } from "@/components/troncal/NotificationsBell";
import { MessagesInbox } from "@/components/troncal/MessagesInbox";
import { usePreferenciasAlerta } from "@/lib/use-alertas";
import { avisarEstadoCarga, avisarPostulacion } from "@/lib/notificaciones.functions";
import { enRegion, mismaCiudad, regionesDe } from "@/lib/regiones";
import {
  getPais,
  type Camion,
  type Carga,
  type PaisCodigo,
} from "@/lib/troncal-data";
import { useTripTracking } from "@/lib/use-trip-tracking";
import { DocExpiryPanel } from "@/components/troncal/DocExpiryPanel";
import { BlockedCompaniesPanel } from "@/components/troncal/BlockedCompaniesPanel";
import { ReturnLoadsSection } from "@/components/troncal/ReturnLoadsSection";
import { useCompartirUbicacion, useGpsObligatorio, useUbicacionViaje } from "@/lib/use-ubicacion-viaje";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TroncalTrack — Cargas y transportistas en Chile" },
      { name: "description", content: "Busca y publica cargas en todo Chile con TroncalTrack. Conecta transportistas y dadores de carga con verificación de identidad." },
      { property: "og:title", content: "TroncalTrack — Cargas y transportistas en Chile" },
      { property: "og:description", content: "Busca y publica cargas en todo Chile con TroncalTrack. Conecta transportistas y dadores de carga con verificación de identidad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FILTROS_VACIOS: Filtros = {
  origen: "",
  destino: "",
  carroceria: "todas",
  fecha: "",
  soloVerificados: false,
  precioMin: "",
  precioMax: "",
  estado: "todos",
  regionOrigen: "todas",
  regionDestino: "todas",
  retorno: false,
};


const CLAVE_BORRADOR = "troncal-borrador-flete";

function coincide(valor: string, filtro: string) {
  return !filtro.trim() || valor.toLowerCase().includes(filtro.trim().toLowerCase());
}

function Index() {
  const [rol, setRol] = useState<Rol>("camionero");
  const [pais, setPais] = useState<PaisCodigo>("CL");
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_VACIOS);
  const [authOpen, setAuthOpen] = useState(false);
  const [authModo, setAuthModo] = useState<"login" | "registro">("login");
  const [camionOpen, setCamionOpen] = useState(false);
  const [fleteOpen, setFleteOpen] = useState(false);
  const [detalle, setDetalle] = useState<Carga | null>(null);
  // Fila abierta del tablero compacto: solo muestra el resumen; las acciones siguen pidiendo sesión.
  const [vistaId, setVistaId] = useState<string | null>(null);
  const setVista = (c: Carga | null) => setVistaId(c?.id ?? null);
  const [postulando, setPostulando] = useState<Carga | null>(null);
  const [enviandoPostulacion, setEnviandoPostulacion] = useState(false);
  const [contacto, setContacto] = useState<Contacto | null>(null);
  const [tipoContacto, setTipoContacto] = useState<TipoContacto | null>(null);
  const [rastreo, setRastreo] = useState<Carga | null>(null);
  const [chatCarga, setChatCarga] = useState<string | null>(null);
  const [viajeActivo, setViajeActivo] = useState<Carga | null>(null);
  const [termsOpen, setTermsOpen] = useState(false);
  const [verificacionOpen, setVerificacionOpen] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("verificacion") === "identidad") {
      setVerificacionOpen(true);
    }
  }, []);
  const [evaluacion, setEvaluacion] = useState<EvaluacionPendiente | null>(null);
  const [comparaOpen, setComparaOpen] = useState(false);
  const [matchingOpen, setMatchingOpen] = useState(false);
  const [podCarga, setPodCarga] = useState<Carga | null>(null);
  const [alertasOpen, setAlertasOpen] = useState(false);
  const [reporte, setReporte] = useState<ObjetoReporte | null>(null);
  const [retorno, setRetorno] = useState<{
    destino: string;
    carroceria: string;
    cargaId: string;
  } | null>(null);

  const sesion = useSesion();
  const calificacionesPendientes = useCalificacionesPendientes(sesion?.id);
  // Datos del asistente de portada: se conservan al registrarse o iniciar sesión.
  const [borradorFlete, setBorradorFlete] = useState<BorradorFlete | null>(null);
  const [publicarPendiente, setPublicarPendiente] = useState(false);
  const sesionLista = Boolean(sesion && !sesion.cargandoPerfil);
  useEffect(() => {
    if (!publicarPendiente || !sesionLista) return;
    setPublicarPendiente(false);
    setFleteOpen(true);
  }, [publicarPendiente, sesionLista]);
  const guardarBorrador = (b: BorradorFlete | null) => {
    setBorradorFlete(b);
    try {
      if (b) window.sessionStorage.setItem(CLAVE_BORRADOR, JSON.stringify(b));
      else window.sessionStorage.removeItem(CLAVE_BORRADOR);
    } catch {
      /* almacenamiento no disponible */
    }
  };
  useEffect(() => {
    try {
      const guardado = window.sessionStorage.getItem(CLAVE_BORRADOR);
      if (!guardado) return;
      const b = JSON.parse(guardado) as Partial<BorradorFlete>;
      if (typeof b.origen === "string" && typeof b.destino === "string") {
        setBorradorFlete({ origen: b.origen, destino: b.destino, carga: typeof b.carga === "string" ? b.carga : "" });
      }
    } catch {
      /* borrador inválido */
    }
  }, []);
  const { camiones: CAMIONES } = usePublicaciones();
  const { cargas: CARGAS } = useCargas(Boolean(sesion));
  const { ids: postuladas, agregar: agregarPostulacion } = useMisPostulaciones(sesion?.id);
  const accesoContacto = Boolean(sesion?.planActivo);
  const navigate = useNavigate();
  const { getViaje, iniciarViaje, finalizarViaje } = useTripTracking();
  const compartir = useCompartirUbicacion(viajeActivo?.id, sesion?.id);
  const gpsObligatorio = useGpsObligatorio(sesion?.rol === "camionero" ? sesion?.id : undefined);
  const ubicacionRastreo = useUbicacionViaje(rastreo?.id);
  const verificaciones = useVerificaciones();
  const prefs = useTableroPrefs();
  useSincronizarFavoritos(sesion?.id);
  useSincronizarBloqueos(sesion?.id);
  const { prefs: alertas, recargar: recargarAlertas } = usePreferenciasAlerta(sesion?.id);
  const paisActual = getPais(pais);

  // El panel privado debe respetar el tipo de cuenta real (camionero o empresa).
  const rolSesion = sesion?.rol;
  useEffect(() => {
    if (rolSesion) setRol(rolSesion);
  }, [rolSesion]);
  const regiones = useMemo(() => regionesDe(paisActual.ciudades), [paisActual.ciudades]);
  const miVerificacion = getVerificacionDe(verificaciones, sesion?.nombre);
  const soyVerificado = miVerificacion.estado === "verificado";
  // Insignias propias: certificado ChileValora vigente e inducción forestal declarada.
  const misInsignias = useInsignias(rol === "camionero" ? sesion?.id : null);

  const cargas = useMemo(
    () =>
      CARGAS.filter(
        (c) =>
          c.pais === pais &&
          // Las cargas de sustancias peligrosas solo las ven transportistas habilitados
          // (certificado ChileValora aprobado y vigente) y el dueño de la publicación.
          (c.tipoCarga !== "peligrosa" ||
            rol !== "camionero" ||
            c.userId === sesion?.id ||
            misInsignias.peligrosas) &&
          coincide(c.origen, filtros.origen) &&
          coincide(c.destino, filtros.destino) &&
          enRegion(c.origen, filtros.regionOrigen) &&
          enRegion(c.destino, filtros.regionDestino) &&
          (!filtros.retorno ||
            !alertas.ciudadBase ||
            mismaCiudad(c.destino, alertas.ciudadBase)) &&
          (filtros.carroceria === "todas" || c.carroceria === filtros.carroceria) &&
          (!filtros.fecha || c.fecha === filtros.fecha) &&
          (!c.soloVerificados || rol !== "camionero" || soyVerificado) &&
          (!filtros.precioMin || c.valorKm >= Number(filtros.precioMin)) &&
          (!filtros.precioMax || c.valorKm <= Number(filtros.precioMax)) &&
          (rol !== "camionero" || !esCargaBloqueada(prefs, c)) &&
          (!filtros.soloVerificados ||
            getVerificacionDe(verificaciones, c.empresa).estado === "verificado"),
      ),
    [
      filtros,
      pais,
      CARGAS,
      verificaciones,
      rol,
      soyVerificado,
      prefs.bloqueadas,
      prefs.bloqueos,
      alertas.ciudadBase,
      misInsignias.peligrosas,
      sesion?.id,
    ],
  );


  const favoritas = useMemo(
    () => CARGAS.filter((c) => prefs.favoritos.includes(c.id)),
    [CARGAS, prefs.favoritos],
  );

  const camiones = useMemo(
    () =>
      CAMIONES.filter(
        (t) =>
          t.pais === pais &&
          // Las publicaciones privadas no aparecen en el tablero general.
          (t.visibilidad !== "privada" ||
            (!!sesion && (t.userId === sesion.id || t.conductor === sesion.nombre))) &&
          coincide(t.origen, filtros.origen) &&
          coincide(t.destino, filtros.destino) &&
          enRegion(t.origen, filtros.regionOrigen) &&
          enRegion(t.destino, filtros.regionDestino) &&
          (filtros.carroceria === "todas" || t.carroceria === filtros.carroceria) &&
          (!filtros.fecha || t.fecha === filtros.fecha) &&
          (filtros.estado === "todos" || (t.estado ?? "buscando") === filtros.estado) &&
          (!filtros.soloVerificados ||
            getVerificacionDe(verificaciones, t.conductor).estado === "verificado"),
      ),
    [filtros, pais, CAMIONES, verificaciones, sesion],
  );



  const esCamionero = rol === "camionero";
  const abrirAuth = (modo: "login" | "registro") => {
    setAuthModo(modo);
    setAuthOpen(true);
  };

  const requiereSesion = (accion: () => void) => {
    if (!sesion) {
      abrirAuth("registro");
      toast.info("Crea tu cuenta", {
        description: "Puedes mirar el tablero libremente; para postular, publicar o contactar necesitas iniciar sesión.",
      });
      return;
    }
    accion();
  };

  const contactarCarga = (c: Carga) =>
    requiereSesion(() => {
      if (!accesoContacto) {
        toast.error("Datos de contacto bloqueados", {
          description: "Necesitas un Plan Pro activo para ver el teléfono y WhatsApp del cargador.",
        });
        void navigate({ to: "/planes" });
        return;
      }
      setContacto({
      titulo: "Contactar al cargador",
      nombre: c.empresa,
      telefono: c.telefono,
        resumen: `${c.origen} → ${c.destino} · ${c.carroceria} · ${c.toneladas} Ton`,
      });
    });

  const contactarCamion = (t: Camion) =>
    setContacto({
      titulo: "Contactar al transportista",
      nombre: t.conductor,
      telefono: t.telefono,
      resumen: `${t.origen} → ${t.destino} · ${t.carroceria} · ${t.toneladas} Ton`,
    });

  const postular = (c: Carga) => {
    if (!sesion) {
      abrirAuth("registro");
      return;
    }
    if (!soyVerificado) {
      const vencido = miVerificacion.estado === "vencido";
      toast.error(
        vencido
          ? "Tu verificación TroncalCheck está vencida"
          : "Para postular por primera vez necesitas completar tu verificación TroncalCheck",
        {
          description: vencido
            ? "Caducó uno de tus documentos obligatorios. Sube el documento renovado: al aprobarlo el equipo, recuperas tu sello y puedes postular."
            : "Sube tus documentos una sola vez: al quedar aprobados, tu sello se reutiliza en todas las cargas siguientes.",
        },
      );
      setVerificacionOpen(true);
      return;
    }
    if (!sesion.planActivo) {
      toast.error("Necesitas activar tu acceso de transporte", {
        description:
          "El plan Transportista con un camión es gratis para siempre y las flotas tienen el primer mes gratis desde su registro. Registra tus patentes en Mi membresía.",
      });
      navigate({ to: "/membresia" });
      return;
    }
    if (c.tipoCarga === "peligrosa" && !misInsignias.peligrosas) {
      toast.error("Te falta la certificación de sustancias peligrosas", {
        description:
          "Para postular a esta carga necesitas el certificado ChileValora de Conductor(a) de sustancias peligrosas, aprobado y vigente. Súbelo desde tu verificación TroncalCheck.",
      });
      setVerificacionOpen(true);
      return;
    }
    if (c.tipoCarga === "forestal" && !misInsignias.forestal) {
      toast.error("Esta carga forestal requiere inducción declarada", {
        description:
          "Declara tu inducción o capacitación de transporte forestal desde tu verificación TroncalCheck y podrás postular.",
      });
      setVerificacionOpen(true);
      return;
    }
    setPostulando(c);
  };

  const confirmarPostulacion = async (linkRastreo: string, contraoferta: string | null) => {
    const c = postulando;
    if (!c || !sesion) return;
    setEnviandoPostulacion(true);
    const error = await postularACarga(c.id, sesion.id, contraoferta ?? `${c.origen} → ${c.destino}`, linkRastreo);
    setEnviandoPostulacion(false);
    if (error) {
      toast.error("No pudimos enviar tu postulación", {
        description: "Verifica que tu plan mensual esté activo e inténtalo nuevamente.",
      });
      return;
    }
    setPostulando(null);
    agregarPostulacion(c.id);
    toast.success("Reserva enviada al instante", {
      description: contraoferta
        ? `${c.empresa} recibió tu contraoferta junto a tus datos de contacto y tu sello TroncalCheck.`
        : `${c.empresa} recibió tu aviso con tus datos de contacto y tu sello TroncalCheck.`,
    });
    try {
      await avisarPostulacion({ data: { cargaId: c.id } });
    } catch {
      /* la postulación ya quedó registrada aunque falle el aviso */
    }
  };



  const iniciar = async (c: Carga) => {
    // El servidor deja el viaje "En Ruta" y genera el código de entrega para la empresa.
    const error = await iniciarViajeEntrega(c.id);
    if (error) {
      toast.error("No pudimos iniciar el viaje", { description: error });
      return;
    }
    iniciarViaje(c.id);
    setViajeActivo(c);
    // Sugerencias de retorno vacío según el destino del viaje en curso.
    setRetorno({ destino: c.destino, carroceria: c.carroceria, cargaId: c.id });
    void avisarEstadoCarga({ data: { cargaId: c.id, estado: "en_ruta" } }).catch(() => {
      /* el aviso es complementario: el viaje ya quedó iniciado */
    });
    toast.success("Viaje iniciado — GPS activo", {
      description: `Estás en ruta de ${c.origen} a ${c.destino}. El cargador puede seguir tu posición.`,
    });
  };

  const finalizar = async (c: Carga) => {
    finalizarViaje(c.id);
    setViajeActivo(null);
    // Privacidad: al entregar la carga se deja de compartir la ubicación.
    void compartir.desactivar();
    setRetorno({ destino: c.destino, carroceria: c.carroceria, cargaId: c.id });
    void avisarEstadoCarga({ data: { cargaId: c.id, estado: "entregada" } }).catch(() => {
      /* el aviso es complementario: la entrega ya quedó registrada */
    });
    // Entrega confirmada con código: el transportista ya puede calificar a la empresa.
    void refrescarCalificaciones();
    if (esCamionero) {
      setEvaluacion({
        cargaId: c.id,
        tipo: "a_empresa",
        contraparte: c.empresa,
        ruta: `${c.origen} → ${c.destino}`,
      });
      return;
    }
    setDetalle(c);
  };


  const rastrear = (c: Carga) => {
    const v = getViaje(c.id);
    if (v.estado === "disponible") {
      toast.info("El viaje aún no comienza", {
        description: "Verás la posición en vivo cuando el transportista inicie el viaje.",
      });
    }
    setRastreo(c);
  };

  const tarifaPromedioKm = (() => {
    const lista = CARGAS.filter((c) => c.pais === pais && c.km > 0);
    if (!lista.length) return 0;
    return Math.round(lista.reduce((a, c) => a + c.valorKm, 0) / lista.length);
  })();


  const vista = vistaId ? (CARGAS.find((c) => c.id === vistaId) ?? null) : null;
  const cerrarVistaY = (accion: (c: Carga) => void) => (c: Carga) => {
    setVista(null);
    accion(c);
  };
  const viajeRastreo = rastreo ? getViaje(rastreo.id) : null;
  const viajeChofer = viajeActivo ? getViaje(viajeActivo.id) : null;
  const enRutaCount = cargas.filter((c) => getViaje(c.id).estado === "en_ruta").length;

  // Flotas: al abrir un viaje en ruta se enciende el GPS una vez (si el permiso falla, queda el botón para reintentar).
  const gpsIntentado = useRef<string | null>(null);
  const viajeActivoId = viajeActivo?.id;
  const viajeActivoEnRuta = viajeChofer?.estado === "en_ruta";
  useEffect(() => {
    if (!gpsObligatorio || !viajeActivoId || !viajeActivoEnRuta || compartir.activo) return;
    if (gpsIntentado.current === viajeActivoId) return;
    gpsIntentado.current = viajeActivoId;
    compartir.activar();
  }, [gpsObligatorio, viajeActivoId, viajeActivoEnRuta, compartir.activo, compartir.activar]);

  return (
    <div className="min-h-screen bg-background">
      <TopSupportBar />
      <Header
        sesion={sesion}
        onSalir={() => {
          cerrarSesion();
          toast.success("Sesión cerrada.");
        }}
        rol={rol}
        onRolChange={setRol}
        onAuth={abrirAuth}
        onPublicarCamion={() => requiereSesion(() => setCamionOpen(true))}
        onPublicarCarga={() => requiereSesion(() => setFleteOpen(true))}
      />
      <Hero onRegistro={() => abrirAuth("registro")}>
        <CargasEjemploHero />
        <QuickQuote
          cargas={CARGAS}
          conSesion={Boolean(sesion)}
          onPublicarFlete={(b) => {
            guardarBorrador(b);
            if (!sesion) setPublicarPendiente(true);
            requiereSesion(() => setFleteOpen(true));
          }}
          onRegistro={(b) => {
            guardarBorrador(b);
            abrirAuth("registro");
          }}
        />
      </Hero>

      <DemoEnAccion onRegistro={() => abrirAuth("registro")} />


      <LiveStatsBanner
        tarifaKm={tarifaPromedioKm}
        equipo={filtros.carroceria}
        onEquipoChange={(v) => {
          setFiltros({ ...filtros, carroceria: v });
          document.getElementById("cargas")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* El tablero es visible para cualquier visitante; solo las acciones exigen sesión. */}
      <main id="cargas" className="mx-auto max-w-6xl px-4 py-6">
        {sesion && (
          <div className="mb-2 text-sm font-semibold text-primary">
            Panel privado de{" "}
            {sesion.cargandoPerfil ? (
              <Skeleton className="inline-block h-4 w-32 align-middle" />
            ) : (
              sesion.nombre
            )}
          </div>
        )}

        {sesion?.rol === "empresa" && <PublicationQuotaNotice userId={sesion.id} revision={CARGAS.filter(c => c.userId === sesion.id).map(c => c.id).join(",")} />}

        {esCamionero && sesion && <GpsPendienteBanner userId={sesion.id} />}

        {esCamionero && sesion && (
          <PushAlertBanner
            tieneAlertas={alertas.origenes.length + alertas.destinos.length + alertas.carrocerias.length > 0}
            onConfigurarAlertas={() => setAlertasOpen(true)}
          />
        )}

        {sesion && (
          <div className="mb-6">
            <TrustProfileCard
              usuario={sesion.nombre}
              userId={sesion.id}
              onVerificar={() => setVerificacionOpen(true)}
              rol={esCamionero ? "camionero" : "empresa"}
            />
          </div>
        )}

        {calificacionesPendientes.length > 0 && (
          <div className="mb-6">
            <PendingRatingsCard pendientes={calificacionesPendientes} onCalificar={setEvaluacion} />
          </div>
        )}

        {esCamionero && sesion && (
          <div className="mb-6">
            <DocExpiryPanel {...(sesion.id ? { userId: sesion.id } : {})} />
          </div>
        )}

        {esCamionero && sesion && (
          <div className="mb-6">
            <BlockedCompaniesPanel />
          </div>
        )}


        {esCamionero && sesion && !soyVerificado && (
          <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-4">
            <p className="min-w-0 flex-1 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                Puedes ver y buscar todas las cargas.
              </span>{" "}
              Necesitarás tu sello TroncalCheck solo cuando postules por primera vez.
            </p>
            <Button variant="outline" onClick={() => setVerificacionOpen(true)}>
              Completar mi verificación
            </Button>
          </div>
        )}

        <section className="mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {esCamionero ? "Buscar Cargas disponibles" : "Buscar Camiones disponibles"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {esCamionero
              ? `Fletes publicados por empresas verificadas en ${paisActual.nombre}. Tarifas en ${paisActual.moneda}.`
              : `Transportistas con disponibilidad confirmada en ${paisActual.nombre}.`}
          </p>

          <div className="mt-4 lg:hidden">
            <RoleSwitcher rol={rol} onChange={setRol} />
          </div>
          <div className="mt-4 hidden lg:block">
            <RoleSwitcher rol={rol} onChange={setRol} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {esCamionero ? (
              <>
                <Button id="publicar-camion" onClick={() => requiereSesion(() => setCamionOpen(true))}>
                  <Truck className="h-4 w-4" /> Publicar mi Camión
                </Button>
                <Button variant="outline" onClick={() => setFiltros(FILTROS_VACIOS)}>
                  <Search className="h-4 w-4" /> Ver todas las cargas
                </Button>
                <Button variant="outline" onClick={() => requiereSesion(() => setComparaOpen(true))}>
                  <Star className="h-4 w-4" /> Mis cargas guardadas ({favoritas.length})
                </Button>
                <Button variant="outline" onClick={() => requiereSesion(() => setAlertasOpen(true))}>
                  <BellRing className="h-4 w-4" /> Mis alertas de coincidencia
                </Button>
                <Button variant="outline" onClick={() => requiereSesion(() => setMatchingOpen(true))}>
                  <Sparkles className="h-4 w-4" /> Buscar cargas con IA
                </Button>
              </>

            ) : (
              <>
                <Button onClick={() => requiereSesion(() => setFleteOpen(true))}>
                  <PackagePlus className="h-4 w-4" /> Publicar Flete
                </Button>
                <Button variant="outline" onClick={() => setFiltros(FILTROS_VACIOS)}>
                  <Search className="h-4 w-4" /> Ver todos los camiones
                </Button>
              </>
            )}
            {sesion && (
              <>
                <MessagesInbox userId={sesion.id} abrirCarga={chatCarga} onCerrarCarga={() => setChatCarga(null)} />
                <NotificationsBell userId={sesion.id} />
              </>
            )}
          </div>
        </section>

        <SearchFilters
          filtros={filtros}
          ciudades={paisActual.ciudades}
          regiones={regiones}
          moneda={paisActual.moneda}
          mostrarEstado={!esCamionero}
          mostrarRetorno={esCamionero}
          ciudadBase={alertas.ciudadBase}
          onChange={setFiltros}
          onLimpiar={() => setFiltros(FILTROS_VACIOS)}
          onConfigurarRetorno={() => requiereSesion(() => setAlertasOpen(true))}
        />
        {sesion?.rol === "camionero" && <LoadMatchingDialog open={matchingOpen} onOpenChange={setMatchingOpen} ciudadBase={alertas.ciudadBase} cargas={CARGAS.filter(c => c.pais === "CL" && c.estado === "activa" && !esCargaBloqueada(prefs, c))} renderCarga={c => <LoadCard carga={c} rol="camionero" viaje={getViaje(c.id)} onDetalles={c => { setMatchingOpen(false); setDetalle(c); }} onContactar={c => { setMatchingOpen(false); contactarCarga(c); }} onIniciar={c => { setMatchingOpen(false); void iniciar(c); }} onFinalizar={c => { setMatchingOpen(false); setPodCarga(c); }} onRastrear={c => { setMatchingOpen(false); rastrear(c); }} onVerViaje={c => { setMatchingOpen(false); setViajeActivo(c); }} onPostular={c => { setMatchingOpen(false); postular(c); }} yaPostulada={postuladas.includes(c.id)} accesoContacto={accesoContacto} />} />}


        <div className="mt-4">
          <EquipmentPills
            valor={filtros.carroceria}
            onChange={(v) => setFiltros({ ...filtros, carroceria: v })}
          />
        </div>

        {esCamionero && (prefs.bloqueadas.length > 0 || prefs.bloqueos.length > 0) && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-3 text-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-foreground">
              <Ban className="h-4 w-4 text-primary" /> Empresas bloqueadas:
            </span>
            {prefs.bloqueos.map((b) => (
              <button
                key={b.id}
                onClick={() => void desbloquearEmpresaCuenta(b.id)}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary"
                title="Desbloquear empresa"
              >
                {b.nombre || "Empresa"} ✕
              </button>
            ))}
            {prefs.bloqueadas.map((b) => (
              <button
                key={b}
                onClick={() => desbloquearEmpresa(b)}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold capitalize text-muted-foreground hover:border-primary hover:text-primary"
                title="Desbloquear empresa"
              >
                {b} ✕
              </button>
            ))}
          </div>
        )}

        {esCamionero && retorno && (
          <ReturnLoadsSection
            destino={retorno.destino}
            carroceria={retorno.carroceria}
            excluirId={retorno.cargaId}
            cargas={CARGAS}
            onDetalles={(c) => setDetalle(c)}
            onCerrar={() => setRetorno(null)}
          />
        )}


        <section className="mt-6">
          <h2 className="mb-3 flex flex-wrap items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {esCamionero
              ? `${cargas.length} cargas encontradas`
              : `${camiones.length} camiones encontrados`}
            {enRutaCount > 0 && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold normal-case text-primary">
                {enRutaCount} en ruta con GPS activo
              </span>
            )}
          </h2>

          <div className="space-y-3">
            {esCamionero
              ? cargas.length > 0 && <CompactLoadBoard cargas={cargas} onAbrir={setVista} />
              : camiones.map((t) => (
                  <TruckCard key={t.id} camion={t} onContactar={contactarCamion} />
                ))}

            {sesion && !esCamionero && cargas.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Mis cargas publicadas
                </h2>
                <div className="space-y-3">
                  {cargas.map((c) => (
                    <LoadCard
                      key={c.id}
                      carga={c}
                      rol={rol}
                      viaje={getViaje(c.id)}
                      onDetalles={(c) => requiereSesion(() => setDetalle(c))}
                      onContactar={contactarCarga}
                      onIniciar={iniciar}
                      onFinalizar={finalizar}
                      onRastrear={rastrear}
                      onVerViaje={setViajeActivo}
                      accesoContacto
                    />
                  ))}
                </div>
              </div>
            )}

            {(esCamionero ? cargas.length : camiones.length) === 0 && (
              <div className="rounded-xl border border-dashed border-border bg-surface p-8 text-center">
                <p className="font-semibold text-foreground">
                  No hay cargas publicadas para esta ruta en este momento.
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {esCamionero
                    ? "Publica tu camión para recibir ofertas directas de empresas cargadoras."
                    : "Publica tu flete para que los transportistas disponibles te contacten al instante."}
                </p>
                <Button
                  className="mt-4"
                  onClick={() =>
                    requiereSesion(() => (esCamionero ? setCamionOpen(true) : setFleteOpen(true)))
                  }
                >
                  {esCamionero ? (
                    <>
                      <Truck className="h-4 w-4" /> Publicar mi Camión
                    </>
                  ) : (
                    <>
                      <PackagePlus className="h-4 w-4" /> Publicar Flete
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>


      <SolutionsSection
        onPublicarCamion={() => requiereSesion(() => setCamionOpen(true))}
        onPublicarFlete={() => requiereSesion(() => setFleteOpen(true))}
        onRegistro={() => abrirAuth("registro")}
      />

      <SafetyProof />


      <BenefitsGrid />

      <PricingPlans onRegistro={() => abrirAuth("registro")} />

      <FaqSection onRegistro={() => abrirAuth("registro")} />

      <section className="mx-auto max-w-6xl px-4 pb-2 pt-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              <Radio className="h-5 w-5 text-primary" />
              Actividad en vivo en Chile
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Explora la red de transporte verificada en Ruta 5. Inicia sesión para ver
              disponibilidad, rutas activas y datos de contacto.
            </p>
          </div>
        </div>

        <AvailabilityPanel
          esCamionero={esCamionero}
          usuario={{
            ...(sesion?.id ? { id: sesion.id } : {}),
            ...(sesion?.nombre ? { nombre: sesion.nombre } : {}),
            ...(sesion?.telefono ? { telefono: sesion.telefono } : {}),
          }}
          bloqueado={!sesion}
          onRequiereSesion={() => abrirAuth("registro")}
        />
      </section>


      <footer id="soporte" className="mt-10 border-t border-border bg-surface">
        <nav aria-labelledby="footer-corredores" className="mx-auto max-w-6xl border-b border-border px-4 py-6">
          <h2 id="footer-corredores" className="text-sm font-extrabold text-foreground">Corredores y Guías</h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
            {CORREDORES.map((c) => (
              <li key={c.slug}>
                <Link to="/rutas/$corredor" params={{ corredor: c.slug }} className="font-medium text-muted-foreground hover:text-primary hover:underline">
                  {c.titulo}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/guias/ingreso-puertos-enrolamiento-asat" className="font-medium text-muted-foreground hover:text-primary hover:underline">
                Ingreso a Puertos: Enrolamiento y ASAT
              </Link>
            </li>
          </ul>
        </nav>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TroncalTrack — Los Ángeles, Región del Biobío, Chile.</p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <button
              onClick={() => setTermsOpen(true)}
              className="cursor-pointer text-left font-medium text-foreground hover:text-primary hover:underline"
            >
              Términos y Condiciones
            </button>
            <Link
              to="/privacidad"
              className="cursor-pointer font-medium text-foreground hover:text-primary hover:underline"
            >
              Política de Privacidad
            </Link>
            <Link
              to="/guia"
              className="cursor-pointer font-medium text-foreground hover:text-primary hover:underline"
            >
              Guía rápida
            </Link>
            <a
              href="#faq"
              className="cursor-pointer font-medium text-foreground hover:text-primary hover:underline"
            >
              Preguntas frecuentes
            </a>
            <Button variant="link" onClick={() => setTipoContacto("soporte")} className="h-auto justify-start p-0 font-medium text-foreground hover:text-primary">
              Soporte
            </Button>
            <button
              onClick={() => abrirAuth("registro")}
              className="cursor-pointer text-left font-medium text-foreground hover:text-primary hover:underline"
            >
              Registro
            </button>
            <Button variant="link" onClick={() => setTipoContacto("sugerencia")} className="h-auto justify-start p-0 font-medium text-foreground hover:text-primary">
              Sugerencias
            </Button>
          </div>
        </div>
        <div className="mx-auto max-w-6xl space-y-2 border-t border-border px-4 py-4 text-xs leading-relaxed text-muted-foreground">
          <p>
            TroncalTrack realiza una revisión manual de los documentos que cada usuario sube a la plataforma (como cédula tributaria, revisión técnica, permiso de circulación y licencia de conducir), documentos cuyo origen son registros públicos como el SII, el Registro Civil y el MTT. TroncalTrack no consulta estas instituciones de forma automática ni en tiempo real. La veracidad y vigencia de la información proporcionada es responsabilidad exclusiva del usuario. TroncalTrack no asume responsabilidad por la falsificación ideológica de documentos por parte de terceros ni garantiza los acuerdos comerciales privados suscritos entre las partes.
          </p>
          <p>
            Precios en pesos chilenos (CLP). TroncalTrack se reserva el derecho de ajustar sus
            tarifas conforme a sus políticas internas de precios, informando oportunamente a los
            usuarios.
          </p>
        </div>
      </footer>

      <AuthDialog open={authOpen} modo={authModo} rol={rol} onOpenChange={setAuthOpen} />
      <CompletarPerfilGoogleDialog
        open={Boolean(sesion?.necesitaRut)}
        rolSugerido={sesion?.rol ?? "camionero"}
        {...(sesion?.nombre ? { nombre: sesion.nombre } : {})}
      />
      {tipoContacto && <ContactSupportDialog tipoInicial={tipoContacto} onClose={() => setTipoContacto(null)} />}
      <PostTruckDialog open={camionOpen} onOpenChange={setCamionOpen} pais={pais} />
      <PostLoadDialog
        open={fleteOpen}
        onOpenChange={(o) => {
          setFleteOpen(o);
          if (!o) guardarBorrador(null);
        }}
        pais={pais}
        inicial={borradorFlete}
      />
      <PostularDialog
        carga={postulando}
        enviando={enviandoPostulacion}
        onOpenChange={(o) => !o && setPostulando(null)}
        onConfirmar={(link, contraoferta) => void confirmarPostulacion(link, contraoferta)}
      />
      <LoadQuickViewDialog carga={vista} onClose={() => setVista(null)}>
        {vista && sesion ? (
          <LoadCard
            carga={vista}
            rol={rol}
            viaje={getViaje(vista.id)}
            onDetalles={cerrarVistaY((c) => setDetalle(c))}
            onContactar={cerrarVistaY(contactarCarga)}
            onIniciar={cerrarVistaY((c) => void iniciar(c))}
            onFinalizar={cerrarVistaY((c) => setPodCarga(c))}
            onRastrear={cerrarVistaY(rastrear)}
            onVerViaje={cerrarVistaY((c) => setViajeActivo(c))}
            onPostular={cerrarVistaY(postular)}
            onReportar={cerrarVistaY((carga) =>
              setReporte({
                tipo: "publicacion",
                cargaId: carga.id,
                reportadoId: carga.userId ?? null,
                nombre: carga.empresa,
                resumen: `${carga.origen} → ${carga.destino}`,
              }),
            )}
            onReportarEmpresa={cerrarVistaY((carga) =>
              setReporte({
                tipo: "empresa",
                cargaId: carga.id,
                reportadoId: carga.userId ?? null,
                nombre: carga.empresa,
                resumen: `${carga.origen} → ${carga.destino}`,
              }),
            )}
            yaPostulada={postuladas.includes(vista.id)}
            accesoContacto={accesoContacto}
          />
        ) : (
          vista && (
            <div className="rounded-lg border border-border bg-card p-3">
              <p className="text-sm text-muted-foreground">
                Para postular a esta carga o ver los datos de contacto necesitas iniciar sesión.
              </p>
              <Button className="mt-3 w-full" onClick={() => cerrarVistaY(postular)(vista)}>
                Postular a esta carga
              </Button>
            </div>
          )
        )}
      </LoadQuickViewDialog>

      <LoadDetailsDialog
        accesoContacto={accesoContacto}
        contactoVerificado={soyVerificado}
        esDueno={Boolean(detalle?.userId && detalle.userId === sesion?.id)}
        carga={detalle}
        onEnviarMensaje={(c) => {
          setDetalle(null);
          setChatCarga(c.id);
        }}
        onOpenChange={(o) => !o && setDetalle(null)}
        onEntregaConforme={(p) => {
          setDetalle(null);
          setEvaluacion(p);
        }}
      />
      <ContactDialog
        contacto={contacto}
        mostrarTelefono={accesoContacto && soyVerificado}
        onOpenChange={(o) => !o && setContacto(null)}
      />
      <DriverTripDialog
        carga={viajeActivo}
        viaje={viajeChofer}
        compartiendo={compartir.activo}
        gpsObligatorio={gpsObligatorio}
        errorUbicacion={compartir.error}
        onCompartirUbicacion={(activar) => {
          // Flotas: mientras el viaje está activo no se permite apagar el GPS.
          if (!activar && gpsObligatorio) return;
          if (activar) {
            compartir.activar();
            toast.success("Compartiendo tu ubicación", {
              description: "Solo la empresa de esta carga la verá. Se apaga al finalizar el viaje.",
            });
            return;
          }
          void compartir.desactivar();
          toast.info("Dejaste de compartir tu ubicación.");
        }}
        onFinalizar={(c) => setPodCarga(c)}
        onOpenChange={(o) => !o && setViajeActivo(null)}
      />
      <TrackingDialog
        carga={rastreo}
        viaje={viajeRastreo}
        ubicacionCompartida={ubicacionRastreo}
        onOpenChange={(o) => !o && setRastreo(null)}
        onEnviarMensaje={(c) => setChatCarga(c.id)}
      />
      <CompareLoadsDialog
        open={comparaOpen}
        onOpenChange={setComparaOpen}
        cargas={favoritas}
        onDetalles={(c) => {
          setComparaOpen(false);
          setDetalle(c);
        }}
      />
      <EntregaCodigoDialog
        carga={podCarga}
        onOpenChange={(o) => !o && setPodCarga(null)}
        onConfirmado={(c) => {
          setPodCarga(null);
          void finalizar(c);
        }}
      />
      <ReportDialog objeto={reporte} onOpenChange={(o) => !o && setReporte(null)} />
      <TermsDialog open={termsOpen} onOpenChange={setTermsOpen} />
      <VerificationDialog
        open={verificacionOpen}
        onOpenChange={setVerificacionOpen}
        usuario={sesion?.nombre ?? ""}
        userId={sesion?.id}
        rol={esCamionero ? "camionero" : "empresa"}
      />
      <AlertPrefsDialog
        open={alertasOpen}
        onOpenChange={setAlertasOpen}
        ciudades={paisActual.ciudades}
        userId={sesion?.id}
        nombre={sesion?.nombre ?? ""}
        email={sesion?.email ?? ""}
        prefsIniciales={alertas}
        onGuardado={() => void recargarAlertas()}
      />
      <RatingDialog
        evaluacion={evaluacion}
        onOpenChange={(o) => !o && setEvaluacion(null)}
      />

      <Toaster />
    </div>
  );
}
