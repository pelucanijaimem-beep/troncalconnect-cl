import { useEffect, useId, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Carga, Carroceria, PaisCodigo, TipoCarga } from "@/lib/troncal-data";

export type CargaDB = Carga & {
  titulo: string;
  estado: "activa" | "completada";
  userId: string;
};

type Fila = {
  id: string;
  user_id?: string;
  titulo: string;
  origen: string;
  destino: string;
  tipo_camion: string;
  precio: number;
  estado: string;
  empresa: string;
  empresa_telefono?: string;
  empresa_verificada: boolean;
  pais: string;
  km: number;
  valor_km: number;
  toneladas: number;
  fecha: string | null;
  hora_retiro: string | null;
  fecha_entrega: string | null;
  detalle?: string;
  solo_verificados: boolean;
  dias_pago: string | null;
  tipo_publicador: string | null;
  visibilidad?: string | null;
  tipo_carga: string | null;
};

const aCarga = (f: Fila): CargaDB => ({
  id: f.id,
  userId: f.user_id ?? "",
  titulo: f.titulo,
  estado: f.estado === "completada" ? "completada" : "activa",
  pais: (f.pais as PaisCodigo) ?? "CL",
  origen: f.origen,
  destino: f.destino,
  km: Number(f.km),
  valorKm: Number(f.valor_km),
  carroceria: f.tipo_camion as Carroceria,
  toneladas: Number(f.toneladas),
  empresa: f.empresa,
  verificada: f.empresa_verificada,
  fecha: f.fecha ?? "",
  horaRetiro: f.hora_retiro ?? "",
  fechaEntrega: f.fecha_entrega ?? "",
  detalle: f.detalle ?? "",
  telefono: f.empresa_telefono ?? "",
  soloVerificados: f.solo_verificados,
  diasPago: f.dias_pago ?? "Pago a 30 días",
  tipoPublicador: f.tipo_publicador === "intermediario" ? "intermediario" : "generador",
  visibilidad: f.visibilidad === "privada" ? "privada" : "publica",
  tipoCarga:
    f.tipo_carga === "peligrosa" || f.tipo_carga === "forestal"
      ? (f.tipo_carga as TipoCarga)
      : "general",
});

/** Una carga suelta por su identificador (la base de datos bloquea las privadas ajenas). */
export async function cargaPorId(id: string): Promise<CargaDB | null> {
  const { data } = await supabase.from("cargas").select("*").eq("id", id).maybeSingle();
  return data ? aCarga(data as Fila) : null;
}

/** Invita por correo a un usuario registrado a ver una carga privada. */
export async function invitarACarga(cargaId: string, email: string) {
  const { data: perfilId } = await supabase.rpc("perfil_id_por_email", {
    p_email: email.trim(),
  });
  if (!perfilId) return "No encontramos una cuenta registrada con ese correo.";
  const { error } = await supabase
    .from("invitaciones_carga")
    .insert({ carga_id: cargaId, invitado_id: perfilId as string });
  if (error && !error.message.includes("duplicate")) return error.message;
  return null;
}

/**
 * Cargas del tablero. Con sesión: lectura completa y en tiempo real.
 * Sin sesión: solo las públicas, por una consulta que no entrega teléfono, detalle ni dueño.
 */
export function useCargas(conSesion: boolean) {
  const [cargas, setCargas] = useState<CargaDB[]>([]);
  const [cargando, setCargando] = useState(false);
  const canalId = useId();

  useEffect(() => {
    let vivo = true;
    setCargando(true);

    const traer = async () => {
      const { data } = conSesion
        ? await supabase.from("cargas").select("*").order("created_at", { ascending: false })
        : await supabase.rpc("cargas_tablero_publico");
      if (!vivo) return;
      setCargas(((data ?? []) as Fila[]).map(aCarga));
      setCargando(false);
    };

    void traer();

    if (!conSesion) {
      // Los visitantes no reciben eventos en vivo: se refresca cada minuto.
      const reloj = window.setInterval(() => void traer(), 60_000);
      return () => {
        vivo = false;
        window.clearInterval(reloj);
      };
    }

    let canal: ReturnType<typeof supabase.channel> | null = null;
    try {
      canal = supabase
        .channel(`cargas-tablero-${canalId}`)
        .on("postgres_changes", { event: "*", schema: "public", table: "cargas" }, () => {
          void traer();
        })
        .subscribe();
    } catch {
      canal = null;
    }

    return () => {
      vivo = false;
      if (canal) {
        try {
          void supabase.removeChannel(canal);
        } catch {
          /* no bloquea la app */
        }
      }
    };
  }, [conSesion, canalId]);

  return { cargas, cargando };
}

export async function publicarCargaDB(entrada: {
  userId: string;
  titulo: string;
  origen: string;
  destino: string;
  tipoCamion: string;
  precio: number;
  empresa: string;
  telefono: string;
  verificada: boolean;
  pais: string;
  km: number;
  valorKm: number;
  toneladas: number;
  fecha: string;
  horaRetiro: string;
  fechaEntrega: string;
  detalle: string;
  soloVerificados: boolean;
  diasPago?: string;
  tipoPublicador?: "generador" | "intermediario";
  visibilidad?: "publica" | "privada";
  tipoCarga?: TipoCarga;
}) {
  const { data, error } = await supabase
    .from("cargas")
    .insert({
      user_id: entrada.userId,
      titulo: entrada.titulo,
      origen: entrada.origen,
      destino: entrada.destino,
      tipo_camion: entrada.tipoCamion,
      precio: entrada.precio,
      empresa: entrada.empresa,
      empresa_telefono: entrada.telefono,
      empresa_verificada: entrada.verificada,
      pais: entrada.pais,
      km: entrada.km,
      valor_km: entrada.valorKm,
      toneladas: entrada.toneladas,
      fecha: entrada.fecha || null,
      hora_retiro: entrada.horaRetiro,
      fecha_entrega: entrada.fechaEntrega || null,
      detalle: entrada.detalle,
      solo_verificados: entrada.soloVerificados,
      dias_pago: entrada.diasPago ?? "Pago a 30 días",
      tipo_publicador: entrada.tipoPublicador ?? "generador",
      visibilidad: entrada.visibilidad ?? "publica",
      tipo_carga: entrada.tipoCarga ?? "general",
    })
    .select("id")
    .single();
  return { id: (data?.id as string | undefined) ?? null, error: error?.message ?? null };
}


export async function completarCarga(id: string) {
  const { error } = await supabase
    .from("cargas")
    .update({ estado: "completada", completada_at: new Date().toISOString() })
    .eq("id", id);
  return error?.message ?? null;
}


/** Postular a una carga. Requiere plan mensual activo (validado también por la base de datos). */
export async function postularACarga(
  cargaId: string,
  userId: string,
  mensaje: string,
  linkRastreoGps?: string,
) {
  const { error } = await supabase.from("postulaciones").insert({
    carga_id: cargaId,
    user_id: userId,
    mensaje,
    link_rastreo_gps: linkRastreoGps?.trim() || null,
  });
  return error?.message ?? null;
}

export function useMisPostulaciones(userId?: string) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    if (!userId) {
      setIds([]);
      return;
    }
    let vivo = true;
    void supabase
      .from("postulaciones")
      .select("carga_id")
      .eq("user_id", userId)
      .then(({ data }) => {
        if (vivo) setIds((data ?? []).map((p) => p.carga_id as string));
      });
    return () => {
      vivo = false;
    };
  }, [userId]);

  return { ids, agregar: (id: string) => setIds((p) => [...p, id]) };
}

/**
 * Postulantes de una carga (solo el dueño puede leerlos por RLS).
 * Devuelve únicamente datos públicos del perfil: nunca documentos ni vencimientos.
 */
export async function postulantesDeCarga(
  cargaId: string,
): Promise<{ id: string; nombre: string; mensaje: string; linkRastreo: string | null }[]> {
  const { data } = await supabase
    .from("postulaciones")
    .select("user_id, mensaje, link_rastreo_gps")
    .eq("carga_id", cargaId)
    .order("created_at", { ascending: true });
  const filas = data ?? [];
  const salida: { id: string; nombre: string; mensaje: string; linkRastreo: string | null }[] = [];
  for (const fila of filas) {
    const { data: perfil } = await supabase.rpc("perfil_publico", {
      p_id: fila.user_id as string,
    });
    const nombre = (perfil as { nombre?: string } | null)?.nombre ?? "Transportista";
    salida.push({
      id: fila.user_id as string,
      nombre,
      mensaje: fila.mensaje ?? "",
      linkRastreo: (fila.link_rastreo_gps as string | null) ?? null,
    });
  }
  return salida;
}

/** Primer camionero que postuló a la carga, para la calificación cruzada. */
export async function primerPostulante(
  cargaId: string,
): Promise<{ id: string; nombre: string } | null> {
  const { data } = await supabase
    .from("postulaciones")
    .select("user_id")
    .eq("carga_id", cargaId)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  if (!data) return null;
  const { data: perfil } = await supabase.rpc("perfil_publico", {
    p_id: data.user_id as string,
  });
  const nombre = (perfil as { nombre?: string } | null)?.nombre;
  return nombre ? { id: data.user_id as string, nombre } : null;
}
