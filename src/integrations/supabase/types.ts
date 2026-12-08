export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      alertas_internas: {
        Row: {
          created_at: string
          datos: NonNullable<Json>
          detalle: string
          estado: string
          id: string
          tipo: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          datos?: NonNullable<Json>
          detalle: string
          estado?: string
          id?: string
          tipo: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          datos?: NonNullable<Json>
          detalle?: string
          estado?: string
          id?: string
          tipo?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      alertas_ruta: {
        Row: {
          created_at: string
          destino: string
          detalle: string
          id: string
          origen: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destino?: string
          detalle?: string
          id?: string
          origen?: string
          tipo?: string
          user_id: string
        }
        Update: {
          created_at?: string
          destino?: string
          detalle?: string
          id?: string
          origen?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      calificaciones: {
        Row: {
          autor_id: string
          autor_nombre: string
          carga_id: string | null
          comentario: string
          created_at: string
          criterios: NonNullable<Json>
          estrellas: number
          etiquetas: string[]
          evaluado_id: string | null
          evaluado_nombre: string
          id: string
          ruta: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          autor_nombre?: string
          carga_id?: string | null
          comentario?: string
          created_at?: string
          criterios?: NonNullable<Json>
          estrellas?: number
          etiquetas?: string[]
          evaluado_id?: string | null
          evaluado_nombre?: string
          id?: string
          ruta?: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          autor_id?: string
          autor_nombre?: string
          carga_id?: string | null
          comentario?: string
          created_at?: string
          criterios?: NonNullable<Json>
          estrellas?: number
          etiquetas?: string[]
          evaluado_id?: string | null
          evaluado_nombre?: string
          id?: string
          ruta?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calificaciones_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      cargas: {
        Row: {
          completada_at: string | null
          created_at: string
          destino: string
          detalle: string
          dias_pago: string
          empresa: string
          empresa_telefono: string
          empresa_verificada: boolean
          estado: Database["public"]["Enums"]["estado_carga"]
          fecha: string | null
          fecha_entrega: string | null
          hora_retiro: string
          id: string
          km: number
          origen: string
          pais: string
          precio: number
          solo_verificados: boolean
          tipo_camion: string
          tipo_carga: string
          tipo_publicador: string
          titulo: string
          toneladas: number
          user_id: string
          valor_km: number
          visibilidad: string
        }
        ComputedFields: never
        Insert: {
          completada_at?: string | null
          created_at?: string
          destino: string
          detalle?: string
          dias_pago?: string
          empresa: string
          empresa_telefono?: string
          empresa_verificada?: boolean
          estado?: Database["public"]["Enums"]["estado_carga"]
          fecha?: string | null
          fecha_entrega?: string | null
          hora_retiro?: string
          id?: string
          km?: number
          origen: string
          pais?: string
          precio?: number
          solo_verificados?: boolean
          tipo_camion: string
          tipo_carga?: string
          tipo_publicador?: string
          titulo: string
          toneladas?: number
          user_id: string
          valor_km?: number
          visibilidad?: string
        }
        Update: {
          completada_at?: string | null
          created_at?: string
          destino?: string
          detalle?: string
          dias_pago?: string
          empresa?: string
          empresa_telefono?: string
          empresa_verificada?: boolean
          estado?: Database["public"]["Enums"]["estado_carga"]
          fecha?: string | null
          fecha_entrega?: string | null
          hora_retiro?: string
          id?: string
          km?: number
          origen?: string
          pais?: string
          precio?: number
          solo_verificados?: boolean
          tipo_camion?: string
          tipo_carga?: string
          tipo_publicador?: string
          titulo?: string
          toneladas?: number
          user_id?: string
          valor_km?: number
          visibilidad?: string
        }
        Relationships: []
      }
      cola_push_cargas: {
        Row: {
          carga_id: string
          created_at: string
          enviados: number
          procesada_at: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          created_at?: string
          enviados?: number
          procesada_at?: string | null
          token: string
        }
        Update: {
          carga_id?: string
          created_at?: string
          enviados?: number
          procesada_at?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "cola_push_cargas_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: true
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      configuracion_membresias: {
        Row: {
          clave: string
          lanzamiento_flotas: boolean
        }
        ComputedFields: never
        Insert: {
          clave: string
          lanzamiento_flotas?: boolean
        }
        Update: {
          clave?: string
          lanzamiento_flotas?: boolean
        }
        Relationships: []
      }
      empresas_bloqueadas: {
        Row: {
          created_at: string
          empresa_id: string
          empresa_nombre: string
          id: string
          transportista_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empresa_id: string
          empresa_nombre?: string
          id?: string
          transportista_id: string
        }
        Update: {
          created_at?: string
          empresa_id?: string
          empresa_nombre?: string
          id?: string
          transportista_id?: string
        }
        Relationships: []
      }
      entregas_conformes: {
        Row: {
          carga_id: string
          confirmada_at: string
          generador_id: string
          transportista_id: string
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          confirmada_at?: string
          generador_id: string
          transportista_id: string
        }
        Update: {
          carga_id?: string
          confirmada_at?: string
          generador_id?: string
          transportista_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entregas_conformes_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: true
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      estado_acceso_ia: {
        Row: {
          actualizado_at: string
          estado: number
          funcion: string
          mensaje: string
        }
        ComputedFields: never
        Insert: {
          actualizado_at?: string
          estado: number
          funcion: string
          mensaje: string
        }
        Update: {
          actualizado_at?: string
          estado?: number
          funcion?: string
          mensaje?: string
        }
        Relationships: []
      }
      favoritos: {
        Row: {
          carga_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          carga_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favoritos_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      intentos_login: {
        Row: {
          bloqueado_hasta: string | null
          clave: string
          created_at: string
          id: string
          intentos: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bloqueado_hasta?: string | null
          clave: string
          created_at?: string
          id?: string
          intentos?: number
          updated_at?: string
        }
        Update: {
          bloqueado_hasta?: string | null
          clave?: string
          created_at?: string
          id?: string
          intentos?: number
          updated_at?: string
        }
        Relationships: []
      }
      invitaciones_carga: {
        Row: {
          carga_id: string
          created_at: string
          id: string
          invitado_id: string
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          created_at?: string
          id?: string
          invitado_id: string
        }
        Update: {
          carga_id?: string
          created_at?: string
          id?: string
          invitado_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitaciones_carga_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      mensajes_carga: {
        Row: {
          autor_id: string
          carga_id: string
          created_at: string
          id: string
          leido: boolean
          texto: string
          transportista_id: string
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          carga_id: string
          created_at?: string
          id?: string
          leido?: boolean
          texto: string
          transportista_id: string
        }
        Update: {
          autor_id?: string
          carga_id?: string
          created_at?: string
          id?: string
          leido?: boolean
          texto?: string
          transportista_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mensajes_carga_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      mensajes_contacto: {
        Row: {
          correo: string
          created_at: string
          id: string
          leido: boolean
          mensaje: string
          nombre: string
          tipo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          correo: string
          created_at?: string
          id?: string
          leido?: boolean
          mensaje: string
          nombre: string
          tipo: string
          user_id?: string | null
        }
        Update: {
          correo?: string
          created_at?: string
          id?: string
          leido?: boolean
          mensaje?: string
          nombre?: string
          tipo?: string
          user_id?: string | null
        }
        Relationships: []
      }
      notificaciones: {
        Row: {
          created_at: string
          datos: NonNullable<Json>
          id: string
          leida: boolean
          mensaje: string
          tipo: string
          titulo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          datos?: NonNullable<Json>
          id?: string
          leida?: boolean
          mensaje?: string
          tipo?: string
          titulo?: string
          user_id: string
        }
        Update: {
          created_at?: string
          datos?: NonNullable<Json>
          id?: string
          leida?: boolean
          mensaje?: string
          tipo?: string
          titulo?: string
          user_id?: string
        }
        Relationships: []
      }
      organizacion_camiones: {
        Row: {
          created_at: string
          gps_dispositivo_id: string | null
          id: string
          organizacion_id: string
          patente: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gps_dispositivo_id?: string | null
          id?: string
          organizacion_id: string
          patente: string
        }
        Update: {
          created_at?: string
          gps_dispositivo_id?: string | null
          id?: string
          organizacion_id?: string
          patente?: string
        }
        Relationships: [
          {
            foreignKeyName: "organizacion_camiones_organizacion_id_fkey"
            columns: ["organizacion_id"]
            isOneToOne: false
            referencedRelation: "organizaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      organizacion_miembros: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          organizacion_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          organizacion_id: string
          user_id: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          organizacion_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organizacion_miembros_organizacion_id_fkey"
            columns: ["organizacion_id"]
            isOneToOne: false
            referencedRelation: "organizaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      organizaciones: {
        Row: {
          created_at: string
          id: string
          nombre: string
          pago_hasta: string | null
          plan: string
          plan_uf: string
          propietario_id: string
          prueba_hasta: string
          segmento: string
          suscripcion_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nombre: string
          pago_hasta?: string | null
          plan?: string
          plan_uf?: string
          propietario_id: string
          prueba_hasta?: string
          segmento: string
          suscripcion_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
          pago_hasta?: string | null
          plan?: string
          plan_uf?: string
          propietario_id?: string
          prueba_hasta?: string
          segmento?: string
          suscripcion_id?: string | null
        }
        Relationships: []
      }
      perfiles: {
        Row: {
          bloqueado: boolean
          created_at: string
          email: string
          fundador: boolean
          fundador_numero: number | null
          id: string
          induccion_forestal: boolean
          induccion_forestal_empresa: string | null
          induccion_forestal_fecha: string | null
          nombre: string
          plan_activo: boolean
          plan_tier: string
          rol: Database["public"]["Enums"]["rol_usuario"]
          rut: string | null
          rut_normalizado: string | null
          telefono: string | null
          tipo_publicador: string
          verificado: boolean
        }
        ComputedFields: never
        Insert: {
          bloqueado?: boolean
          created_at?: string
          email?: string
          fundador?: boolean
          fundador_numero?: number | null
          id: string
          induccion_forestal?: boolean
          induccion_forestal_empresa?: string | null
          induccion_forestal_fecha?: string | null
          nombre?: string
          plan_activo?: boolean
          plan_tier?: string
          rol?: Database["public"]["Enums"]["rol_usuario"]
          rut?: string | null
          rut_normalizado?: never
          telefono?: string | null
          tipo_publicador?: string
          verificado?: boolean
        }
        Update: {
          bloqueado?: boolean
          created_at?: string
          email?: string
          fundador?: boolean
          fundador_numero?: number | null
          id?: string
          induccion_forestal?: boolean
          induccion_forestal_empresa?: string | null
          induccion_forestal_fecha?: string | null
          nombre?: string
          plan_activo?: boolean
          plan_tier?: string
          rol?: Database["public"]["Enums"]["rol_usuario"]
          rut?: string | null
          rut_normalizado?: never
          telefono?: string | null
          tipo_publicador?: string
          verificado?: boolean
        }
        Relationships: []
      }
      postulaciones: {
        Row: {
          carga_id: string
          created_at: string
          id: string
          link_rastreo_gps: string | null
          mensaje: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          created_at?: string
          id?: string
          link_rastreo_gps?: string | null
          mensaje?: string
          user_id: string
        }
        Update: {
          carga_id?: string
          created_at?: string
          id?: string
          link_rastreo_gps?: string | null
          mensaje?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "postulaciones_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      preferencias_alertas: {
        Row: {
          activo: boolean
          alertas_email: boolean
          carrocerias: string[]
          ciudad_base: string
          created_at: string
          destinos: string[]
          email: string
          id: string
          nombre: string
          origenes: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          alertas_email?: boolean
          carrocerias?: string[]
          ciudad_base?: string
          created_at?: string
          destinos?: string[]
          email?: string
          id?: string
          nombre?: string
          origenes?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          activo?: boolean
          alertas_email?: boolean
          carrocerias?: string[]
          ciudad_base?: string
          created_at?: string
          destinos?: string[]
          email?: string
          id?: string
          nombre?: string
          origenes?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      prerevision_documentos: {
        Row: {
          clave: string
          motivo: string
          revisado_at: string
          ruta: string
          user_id: string
          veredicto: string
        }
        ComputedFields: never
        Insert: {
          clave: string
          motivo?: string
          revisado_at?: string
          ruta: string
          user_id: string
          veredicto: string
        }
        Update: {
          clave?: string
          motivo?: string
          revisado_at?: string
          ruta?: string
          user_id?: string
          veredicto?: string
        }
        Relationships: []
      }
      publicaciones_contadores: {
        Row: {
          cantidad: number
          facturacion_id: string
          mes: string
        }
        ComputedFields: never
        Insert: {
          cantidad?: number
          facturacion_id: string
          mes: string
        }
        Update: {
          cantidad?: number
          facturacion_id?: string
          mes?: string
        }
        Relationships: []
      }
      publicaciones_uso: {
        Row: {
          carga_id: string
          facturacion_id: string
          fundador: boolean
          historica: boolean
          importe_uf: number
          incluidas: number | null
          mes: string
          ordinal: number
          organizacion_id: string | null
          plan: string
          publicada_at: string
          tarifa_uf: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          facturacion_id: string
          fundador?: boolean
          historica?: boolean
          importe_uf?: number
          incluidas?: number | null
          mes: string
          ordinal: number
          organizacion_id?: string | null
          plan: string
          publicada_at?: string
          tarifa_uf?: number
          user_id: string
        }
        Update: {
          carga_id?: string
          facturacion_id?: string
          fundador?: boolean
          historica?: boolean
          importe_uf?: number
          incluidas?: number | null
          mes?: string
          ordinal?: number
          organizacion_id?: string | null
          plan?: string
          publicada_at?: string
          tarifa_uf?: number
          user_id?: string
        }
        Relationships: []
      }
      reportes: {
        Row: {
          carga_id: string | null
          created_at: string
          detalle: string
          estado: string
          id: string
          motivo: string
          nota_admin: string
          reportado_id: string | null
          reportado_nombre: string
          reportante_id: string
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          carga_id?: string | null
          created_at?: string
          detalle?: string
          estado?: string
          id?: string
          motivo?: string
          nota_admin?: string
          reportado_id?: string | null
          reportado_nombre?: string
          reportante_id: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          carga_id?: string | null
          created_at?: string
          detalle?: string
          estado?: string
          id?: string
          motivo?: string
          nota_admin?: string
          reportado_id?: string | null
          reportado_nombre?: string
          reportante_id?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reportes_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      sesiones_identidad: {
        Row: {
          created_at: string
          entorno: string
          estado: string
          eventos: string[]
          rut_coincide: boolean | null
          session_id: string
          ultimo_evento: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entorno?: string
          estado?: string
          eventos?: string[]
          rut_coincide?: boolean | null
          session_id: string
          ultimo_evento?: number
          user_id: string
        }
        Update: {
          created_at?: string
          entorno?: string
          estado?: string
          eventos?: string[]
          rut_coincide?: boolean | null
          session_id?: string
          ultimo_evento?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sesiones_identidad_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      solicitudes_eliminacion: {
        Row: {
          created_at: string
          email: string
          estado: string
          id: string
          motivo: string
          origen: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          estado?: string
          id?: string
          motivo?: string
          origen?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          estado?: string
          id?: string
          motivo?: string
          origen?: string
          updated_at?: string
        }
        Relationships: []
      }
      suscripciones_push: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_agent: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_agent?: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_agent?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "suscripciones_push_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vencimientos_documentales: {
        Row: {
          avisos: NonNullable<Json>
          carga_peligrosa: string | null
          created_at: string
          id: string
          patente: string
          permiso_circulacion: string | null
          revision_tecnica: string | null
          soap: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avisos?: NonNullable<Json>
          carga_peligrosa?: string | null
          created_at?: string
          id?: string
          patente?: string
          permiso_circulacion?: string | null
          revision_tecnica?: string | null
          soap?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avisos?: NonNullable<Json>
          carga_peligrosa?: string | null
          created_at?: string
          id?: string
          patente?: string
          permiso_circulacion?: string | null
          revision_tecnica?: string | null
          soap?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      verificaciones: {
        Row: {
          asegurado: boolean
          checklist: NonNullable<Json>
          chilevalora_numero: string | null
          chilevalora_vigencia: string | null
          created_at: string
          didit_actualizado_at: string | null
          didit_decision: Json | null
          didit_estado: string | null
          didit_nombre_completo: string | null
          didit_rut_coincide: boolean | null
          didit_rut_extraido: string | null
          didit_session_id: string | null
          documentos: NonNullable<Json>
          estado: string
          id: string
          nombre: string
          nota_admin: string
          requiere_revision_manual: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asegurado?: boolean
          checklist?: NonNullable<Json>
          chilevalora_numero?: string | null
          chilevalora_vigencia?: string | null
          created_at?: string
          didit_actualizado_at?: string | null
          didit_decision?: Json | null
          didit_estado?: string | null
          didit_nombre_completo?: string | null
          didit_rut_coincide?: boolean | null
          didit_rut_extraido?: string | null
          didit_session_id?: string | null
          documentos?: NonNullable<Json>
          estado?: string
          id?: string
          nombre?: string
          nota_admin?: string
          requiere_revision_manual?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          asegurado?: boolean
          checklist?: NonNullable<Json>
          chilevalora_numero?: string | null
          chilevalora_vigencia?: string | null
          created_at?: string
          didit_actualizado_at?: string | null
          didit_decision?: Json | null
          didit_estado?: string | null
          didit_nombre_completo?: string | null
          didit_rut_coincide?: boolean | null
          didit_rut_extraido?: string | null
          didit_session_id?: string | null
          documentos?: NonNullable<Json>
          estado?: string
          id?: string
          nombre?: string
          nota_admin?: string
          requiere_revision_manual?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      viajes_entrega: {
        Row: {
          carga_id: string
          codigo: string
          entrega_lat: number | null
          entrega_lng: number | null
          entrega_precision_m: number | null
          entregado_at: string | null
          estado: string
          generador_id: string
          iniciado_at: string
          intentos_fallidos: number
          receptor_nombre: string | null
          receptor_rut: string | null
          transportista_id: string
        }
        ComputedFields: never
        Insert: {
          carga_id: string
          codigo: string
          entrega_lat?: number | null
          entrega_lng?: number | null
          entrega_precision_m?: number | null
          entregado_at?: string | null
          estado?: string
          generador_id: string
          iniciado_at?: string
          intentos_fallidos?: number
          receptor_nombre?: string | null
          receptor_rut?: string | null
          transportista_id: string
        }
        Update: {
          carga_id?: string
          codigo?: string
          entrega_lat?: number | null
          entrega_lng?: number | null
          entrega_precision_m?: number | null
          entregado_at?: string | null
          estado?: string
          generador_id?: string
          iniciado_at?: string
          intentos_fallidos?: number
          receptor_nombre?: string | null
          receptor_rut?: string | null
          transportista_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "viajes_entrega_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: true
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
      viajes_ubicacion: {
        Row: {
          activo: boolean
          carga_id: string
          created_at: string
          id: string
          lat: number
          lng: number
          precision_m: number | null
          transportista_id: string
          updated_at: string
          velocidad: number
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          carga_id: string
          created_at?: string
          id?: string
          lat: number
          lng: number
          precision_m?: number | null
          transportista_id: string
          updated_at?: string
          velocidad?: number
        }
        Update: {
          activo?: boolean
          carga_id?: string
          created_at?: string
          id?: string
          lat?: number
          lng?: number
          precision_m?: number | null
          transportista_id?: string
          updated_at?: string
          velocidad?: number
        }
        Relationships: [
          {
            foreignKeyName: "viajes_ubicacion_carga_id_fkey"
            columns: ["carga_id"]
            isOneToOne: false
            referencedRelation: "cargas"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calificar_viaje: {
        Args: {
          p_carga: string
          p_comentario: string
          p_estrellas: number
          p_etiquetas: string[]
        }
        Returns: string
      }
      carga_es_mia: {
        Args: { _carga_id: string; _user_id: string }
        Returns: boolean
      }
      carga_invitado: {
        Args: { _carga_id: string; _user_id: string }
        Returns: boolean
      }
      cargas_publicadas_mes_actual: {
        Args: { _user_id: string }
        Returns: number
      }
      cargas_tablero_publico: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          destino: string
          dias_pago: string
          empresa: string
          empresa_verificada: boolean
          estado: string
          fecha: string
          fecha_entrega: string
          hora_retiro: string
          id: string
          km: number
          origen: string
          pais: string
          precio: number
          solo_verificados: boolean
          tipo_camion: string
          tipo_carga: string
          tipo_publicador: string
          titulo: string
          toneladas: number
          valor_km: number
        }[]
      }
      codigo_entrega_carga: { Args: { p_carga: string }; Returns: Json }
      confirmar_entrega_codigo: {
        Args: {
          p_carga: string
          p_codigo: string
          p_lat?: number
          p_lng?: number
          p_nombre: string
          p_precision?: number
          p_rut: string
        }
        Returns: Json
      }
      confirmar_entrega_conforme: {
        Args: { p_carga: string; p_transportista: string }
        Returns: undefined
      }
      conversacion_permitida: {
        Args: { _carga_id: string; _transportista_id: string; _user_id: string }
        Returns: boolean
      }
      cupos_fundador: { Args: Record<PropertyKey, never>; Returns: number }
      etiquetas_calificacion_validas: {
        Args: { p_etiquetas: string[]; p_tipo: string }
        Returns: boolean
      }
      generar_codigo_entrega: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      gestionar_membresia: {
        Args: { p_accion: string; p_valor?: string }
        Returns: Json
      }
      gestionar_membresia_uf: {
        Args: { p_accion: string; p_valor?: string }
        Returns: Json
      }
      gps_viaje_obligatorio: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      guardar_chilevalora: {
        Args: { p_numero: string; p_ruta: string; p_vigencia: string }
        Returns: undefined
      }
      iniciar_viaje_entrega: { Args: { p_carga: string }; Returns: Json }
      insignias_transportista: { Args: { p_id: string }; Returns: Json }
      limite_publicaciones_mes: { Args: { _tier: string }; Returns: number }
      marcar_mensajes_leidos: {
        Args: { p_carga: string; p_transportista: string }
        Returns: undefined
      }
      metricas_marketplace: { Args: Record<PropertyKey, never>; Returns: Json }
      mi_chilevalora: { Args: Record<PropertyKey, never>; Returns: Json }
      mi_consumo_publicaciones: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      mi_membresia: { Args: Record<PropertyKey, never>; Returns: Json }
      mi_membresia_uf: { Args: Record<PropertyKey, never>; Returns: Json }
      mi_perfil: { Args: Record<PropertyKey, never>; Returns: Json }
      mi_verificacion_resumen: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      mis_calificaciones_pendientes: {
        Args: Record<PropertyKey, never>
        Returns: {
          carga_id: string
          confirmada_at: string
          contraparte: string
          ruta: string
          tipo: string
        }[]
      }
      mis_conversaciones: { Args: Record<PropertyKey, never>; Returns: Json }
      normalizar_rut: { Args: { p_rut: string }; Returns: string }
      perfil_id_por_email: { Args: { p_email: string }; Returns: string }
      perfil_publico: { Args: { p_id: string }; Returns: Json }
      perfiles_admin: { Args: Record<PropertyKey, never>; Returns: Json }
      procesar_identidad_v2: {
        Args: {
          p_decision: Json
          p_entorno: string
          p_estado: string
          p_event: string
          p_fecha: number
          p_session: string
        }
        Returns: string
      }
      procesar_resultado_identidad: {
        Args: {
          p_entorno: string
          p_estado: string
          p_event: string
          p_fecha: number
          p_rut: string
          p_session: string
        }
        Returns: string
      }
      regenerar_codigo_entrega: { Args: { p_carga: string }; Returns: string }
      registrar_gps_camion: {
        Args: { p_camion: string; p_gps: string }
        Returns: Json
      }
      registrar_sesion_identidad_v2: {
        Args: { p_session: string; p_user: string }
        Returns: undefined
      }
      registrar_suscripcion_push: {
        Args: {
          p_auth: string
          p_endpoint: string
          p_p256dh: string
          p_user_agent: string
        }
        Returns: undefined
      }
      reportes_ruta_recientes: {
        Args: {
          p_ciudades: string[]
          p_dias?: number
          p_exacta?: boolean
          p_limite?: number
        }
        Returns: {
          created_at: string
          destino: string
          detalle: string
          id: string
          origen: string
          tipo: string
        }[]
      }
      reputacion_usuarios: {
        Args: Record<PropertyKey, never>
        Returns: {
          evaluado_id: string
          promedio: number
          total: number
        }[]
      }
      resenas_recibidas: {
        Args: { p_id: string; p_limite?: number }
        Returns: {
          autor_nombre: string
          comentario: string
          created_at: string
          estrellas: number
          etiquetas: string[]
          id: string
          ruta: string
          tipo: string
        }[]
      }
      reservar_cupo_fundador: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      rut_chileno_valido: { Args: { p_rut: string }; Returns: boolean }
      rut_registrado: { Args: { p_rut: string }; Returns: boolean }
      tarifa_ruta: {
        Args: { _destino: string; _origen: string }
        Returns: {
          promedio: number
          registros: number
        }[]
      }
      tiene_plan_activo: { Args: { _user_id: string }; Returns: boolean }
      tiene_rol: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      verificaciones_publicas: {
        Args: Record<PropertyKey, never>
        Returns: {
          asegurado: boolean
          estado: string
          nombre: string
          updated_at: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "usuario"
      estado_carga: "activa" | "completada"
      rol_usuario: "camionero" | "empresa"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "usuario"],
      estado_carga: ["activa", "completada"],
      rol_usuario: ["camionero", "empresa"],
    },
  },
} as const
