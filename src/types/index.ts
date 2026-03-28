export enum TipoUsuario {
  EMPRESA = 'EMPRESA',
  TRABAJADOR = 'TRABAJADOR'
}

export enum TipoContrato {
  PLAZO_FIJO = 'PLAZO_FIJO',
  HONORARIOS = 'HONORARIOS'
}

export enum EstadoOferta {
  ABIERTA = 'ABIERTA',
  CERRADA = 'CERRADA',
  CON_CANDIDATOS = 'CON_CANDIDATOS',
  COMPLETADA = 'COMPLETADA'
}

export enum EstadoPostulacion {
  PENDIENTE = 'PENDIENTE',
  ACEPTADO = 'ACEPTADO',
  RECHAZADO = 'RECHAZADO'
}

export enum PlanSuscripcion {
  BASICO = 'BASICO',
  PROFESIONAL = 'PROFESIONAL',
  ENTERPRISE = 'ENTERPRISE',
  TRIAL = 'TRIAL'
}

export interface User {
  id: string
  email: string
  nombre: string | null
  avatar_url: string | null
  tipo: TipoUsuario
  created_at: string
}

export interface Empresa {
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
  plan: PlanSuscripcion
  fecha_trial_fin: string | null
  publicaciones_usadas: number
  busquedas_usadas: number
  created_at: string
  updated_at: string
  suscripcion_activa?: Suscripcion | null
}

export interface Disponibilidad {
  dias: string[]
  horarios: ('mañana' | 'tarde' | 'noche' | 'full_time')[]
}

export interface PretensionRenta {
  min: number
  max: number
  tipo: 'hora' | 'jornada' | 'mes'
}

export interface Certificacion {
  nombre: string
  fecha_emision: string
  url_certificado?: string
}

export interface Experiencia {
  empresa: string
  cargo: string
  periodo: {
    inicio: string
    fin: string | null
  }
  descripcion: string
}

export interface Trabajador {
  id: string
  usuario_id: string
  nombre_completo: string
  rut: string
  fecha_nacimiento: string | null
  telefono: string
  region: string
  comuna: string
  movilizacion_propia: boolean
  disponibilidad: Disponibilidad
  pretension_renta: PretensionRenta
  experiencia: Experiencia[]
  certificaciones: Certificacion[]
  created_at: string
  updated_at: string
}

export interface Remuneracion {
  monto: number
  forma_pago: 'hora' | 'jornada' | 'mes'
}

export interface RequisitosOferta {
  certificaciones?: string[]
  experiencia_min?: number
  movilizacion?: boolean
  renta_max?: number
}

export interface Oferta {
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
  remuneration: Remuneracion
  tipo_contrato: TipoContrato
  requisitos: RequisitosOferta
  estado: EstadoOferta
  score_promedio: number | null
  created_at: string
  updated_at: string
  empresa?: Empresa
  postulaciones?: Postulacion[]
}

export interface Postulacion {
  id: string
  oferta_id: string
  trabajador_id: string
  score_match: number
  mensaje: string | null
  estado: EstadoPostulacion
  created_at: string
  updated_at: string
  oferta?: Oferta
  trabajador?: Trabajador
}

export interface Suscripcion {
  id: string
  empresa_id: string
  plan: PlanSuscripcion
  fecha_inicio: string
  fecha_fin: string
  estado: 'ACTIVA' | 'VENCIDA' | 'CANCELADA'
  created_at: string
}

export interface MatchResult {
  trabajador_id: string
  score: number
  certificacionScore: number
  disponibilidadScore: number
  ubicacionScore: number
  rentaScore: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export const CATEGORIAS_TRABAJO = [
  'Guardia',
  'Conserje',
  'Temporero',
  'Carga/Descarga',
  'Niñera',
  'Aseo',
  'Electricista',
  'Otro'
] as const

export const REGIONES_CHILE = [
  'Metropolitana',
  'Valparaíso',
  'O\'Higgins'
] as const

export const DIAS_SEMANA = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo'
] as const

export const HORARIOS = [
  { value: 'mañana', label: 'Mañana (08:00 - 14:00)' },
  { value: 'tarde', label: 'Tarde (14:00 - 20:00)' },
  { value: 'noche', label: 'Noche (20:00 - 06:00)' },
  { value: 'full_time', label: 'Tiempo completo' }
] as const

export const CERTIFICACIONES_DISPONIBLES = [
  { nombre: 'OS10', label: 'OS10 - Vigilante', categorias: ['Guardia'] },
  { nombre: 'SEC', label: 'SEC - Electricista', categorias: ['Electricista'] },
  { nombre: 'Primeros Auxilios', label: 'Primeros Auxilios', categorias: ['Guardia', 'Niñera'] },
  { nombre: 'Manejo de Alimentos', label: 'Manejo de Alimentos', categorias: ['Aseo', 'Temporero'] }
] as const
