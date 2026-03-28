export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      Usuario: {
        Row: {
          id: string
          email: string
          nombre: string | null
          avatar_url: string | null
          tipo: 'EMPRESA' | 'TRABAJADOR'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          nombre?: string | null
          avatar_url?: string | null
          tipo: 'EMPRESA' | 'TRABAJADOR'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          nombre?: string | null
          avatar_url?: string | null
          tipo?: 'EMPRESA' | 'TRABAJADOR'
          created_at?: string
          updated_at?: string
        }
      }
      Empresa: {
        Row: {
          id: string
          usuario_id: string
          razon_social: string
          rut: string
          giro: string | null
          direccion: string
          telefono: string
          contacto_nombre: string
          region: string
          logo_url: string | null
          plan: 'BASICO' | 'PROFESIONAL' | 'ENTERPRISE' | 'TRIAL'
          fecha_trial_fin: string | null
          publicaciones_usadas: number
          busquedas_usadas: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          usuario_id: string
          razon_social: string
          rut: string
          giro?: string | null
          direccion: string
          telefono: string
          contacto_nombre: string
          region: string
          logo_url?: string | null
          plan?: 'BASICO' | 'PROFESIONAL' | 'ENTERPRISE' | 'TRIAL'
          fecha_trial_fin?: string | null
          publicaciones_usadas?: number
          busquedas_usadas?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          usuario_id?: string
          razon_social?: string
          rut?: string
          giro?: string | null
          direccion?: string
          telefono?: string
          contacto_nombre?: string
          region?: string
          logo_url?: string | null
          plan?: 'BASICO' | 'PROFESIONAL' | 'ENTERPRISE' | 'TRIAL'
          fecha_trial_fin?: string | null
          publicaciones_usadas?: number
          busquedas_usadas?: number
          created_at?: string
          updated_at?: string
        }
      }
      Trabajador: {
        Row: {
          id: string
          usuario_id: string
          nombre_completo: string
          rut: string
          fecha_nacimiento: string | null
          telefono: string
          region: string
          comuna: string
          movilizacion_propia: boolean
          disponibilidad: Json
          pretension_renta: Json
          experiencia: Json
          certificaciones: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          usuario_id: string
          nombre_completo: string
          rut: string
          fecha_nacimiento?: string | null
          telefono: string
          region: string
          comuna: string
          movilizacion_propia?: boolean
          disponibilidad?: Json
          pretension_renta?: Json
          experiencia?: Json
          certificaciones?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          usuario_id?: string
          nombre_completo?: string
          rut?: string
          fecha_nacimiento?: string | null
          telefono?: string
          region?: string
          comuna?: string
          movilizacion_propia?: boolean
          disponibilidad?: Json
          pretension_renta?: Json
          experiencia?: Json
          certificaciones?: Json
          created_at?: string
          updated_at?: string
        }
      }
      Oferta: {
        Row: {
          id: string
          empresa_id: string
          titulo: string
          categoria: string
          descripcion: string
          region: string
          comuna: string
          fecha_inicio: string
          fecha_fin: string | null
          jornada: string
          horario: string | null
          remuneration: Json
          tipo_contrato: 'PLAZO_FIJO' | 'HONORARIOS'
          requisitos: Json
          estado: 'ABIERTA' | 'CERRADA' | 'CON_CANDIDATOS' | 'COMPLETADA'
          score_promedio: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          empresa_id: string
          titulo: string
          categoria: string
          descripcion: string
          region: string
          comuna: string
          fecha_inicio: string
          fecha_fin?: string | null
          jornada: string
          horario?: string | null
          remuneration: Json
          tipo_contrato: 'PLAZO_FIJO' | 'HONORARIOS'
          requisitos: Json
          estado?: 'ABIERTA' | 'CERRADA' | 'CON_CANDIDATOS' | 'COMPLETADA'
          score_promedio?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          empresa_id?: string
          titulo?: string
          categoria?: string
          descripcion?: string
          region?: string
          comuna?: string
          fecha_inicio?: string
          fecha_fin?: string | null
          jornada?: string
          horario?: string | null
          remuneration?: Json
          tipo_contrato?: 'PLAZO_FIJO' | 'HONORARIOS'
          requisitos?: Json
          estado?: 'ABIERTA' | 'CERRADA' | 'CON_CANDIDATOS' | 'COMPLETADA'
          score_promedio?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      Postulacion: {
        Row: {
          id: string
          oferta_id: string
          trabajador_id: string
          score_match: number
          mensaje: string | null
          estado: 'PENDIENTE' | 'ACEPTADO' | 'RECHAZADO'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          oferta_id: string
          trabajador_id: string
          score_match: number
          mensaje?: string | null
          estado?: 'PENDIENTE' | 'ACEPTADO' | 'RECHAZADO'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          oferta_id?: string
          trabajador_id?: string
          score_match?: number
          mensaje?: string | null
          estado?: 'PENDIENTE' | 'ACEPTADO' | 'RECHAZADO'
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
