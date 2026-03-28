import type { User, Empresa, Trabajador, Oferta, Postulacion } from '@/types'

export const mockUser: User = {
  id: 'user-1',
  email: 'empresa@ejemplo.cl',
  nombre: 'Constructora ABC',
  avatar_url: null,
  tipo: 'EMPRESA',
  created_at: '2024-01-15T10:00:00Z'
}

export const mockUserTrabajador: User = {
  id: 'user-2',
  email: 'juan.perez@email.cl',
  nombre: 'Juan Pérez',
  avatar_url: null,
  tipo: 'TRABAJADOR',
  created_at: '2024-01-10T10:00:00Z'
}

export const mockEmpresa: Empresa = {
  id: 'emp-1',
  usuario_id: 'user-1',
  razon_social: 'Constructora ABC SpA',
  rut: '77.123.456-7',
  giro: 'Construcción',
  direccion: 'Av. Libertador Bernardo O\'Higgins 1234, Santiago',
  telefono: '+56 9 1234 5678',
  contacto_nombre: 'María González',
  region: 'Metropolitana',
  logo_url: null,
  plan: 'PROFESIONAL',
  fecha_trial_fin: null,
  publicaciones_usadas: 8,
  busquedas_usadas: 23,
  created_at: '2024-01-15T10:00:00Z',
  updated_at: '2024-01-20T10:00:00Z',
  suscripcion_activa: {
    id: 'sub-1',
    empresa_id: 'emp-1',
    plan: 'PROFESIONAL',
    fecha_inicio: '2024-01-15T10:00:00Z',
    fecha_fin: '2024-02-15T10:00:00Z',
    estado: 'ACTIVA',
    created_at: '2024-01-15T10:00:00Z'
  }
}

export const mockTrabajador: Trabajador = {
  id: 'tra-1',
  usuario_id: 'user-2',
  nombre_completo: 'Juan Carlos Pérez Muñoz',
  rut: '12.345.678-9',
  fecha_nacimiento: '1990-05-15',
  telefono: '+56 9 8765 4321',
  region: 'Metropolitana',
  comuna: 'Maipú',
  movilizacion_propia: true,
  disponibilidad: {
    dias: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
    horarios: ['mañana', 'tarde']
  },
  pretension_renta: {
    min: 500000,
    max: 800000,
    tipo: 'mes'
  },
  experiencia: [
    {
      empresa: 'Seguridad Pro',
      cargo: 'Guardia de Seguridad',
      periodo: { inicio: '2020-01', fin: '2023-06' },
      descripcion: 'Vigilancia en edificios corporativos y eventos masivos'
    },
    {
      empresa: 'Conserjes Chile',
      cargo: 'Conserje',
      periodo: { inicio: '2018-06', fin: '2019-12' },
      descripcion: 'Mantención y limpieza en conjunto habitacional'
    }
  ],
  certificaciones: [
    {
      nombre: 'OS10',
      fecha_emision: '2023-03-15',
      url_certificado: null
    },
    {
      nombre: 'Primeros Auxilios',
      fecha_emision: '2022-11-20',
      url_certificado: null
    }
  ],
  created_at: '2024-01-10T10:00:00Z',
  updated_at: '2024-01-18T10:00:00Z'
}

export const mockOfertas: Oferta[] = [
  {
    id: 'ofe-1',
    empresa_id: 'emp-1',
    empresa: mockEmpresa,
    titulo: 'Guardia de Seguridad para Evento',
    categoria: 'Guardia',
    descripcion: 'Se necesita guardia de seguridad para evento corporativo en Centro de Eventos Car南极. Turno de 8 horas.',
    region: 'Metropolitana',
    comuna: 'Providencia',
    fecha_inicio: '2024-02-15T08:00:00Z',
    fecha_fin: '2024-02-15T20:00:00Z',
    jornada: 'full_time',
    horario: '08:00 - 20:00',
    remuneration: { monto: 30000, forma_pago: 'jornada' },
    tipo_contrato: 'HONORARIOS',
    requisitos: {
      certificaciones: ['OS10'],
      experiencia_min: 1,
      movilizacion: true,
      renta_max: 35000
    },
    estado: 'ABIERTA',
    score_promedio: 85.5,
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z'
  },
  {
    id: 'ofe-2',
    empresa_id: 'emp-1',
    empresa: mockEmpresa,
    titulo: 'Conserje para Edificio Corporativo',
    categoria: 'Conserje',
    descripcion: 'Buscamos conserje para edificio de oficinas en Las Condes. Turno día, Lunes a Viernes.',
    region: 'Metropolitana',
    comuna: 'Las Condes',
    fecha_inicio: '2024-02-01T08:00:00Z',
    fecha_fin: null,
    jornada: 'full_time',
    horario: '08:00 - 18:00',
    remuneration: { monto: 650000, forma_pago: 'mes' },
    tipo_contrato: 'PLAZO_FIJO',
    requisitos: {
      certificaciones: [],
      experiencia_min: 2,
      movilizacion: false,
      renta_max: 700000
    },
    estado: 'ABIERTA',
    score_promedio: 78.2,
    created_at: '2024-01-18T14:30:00Z',
    updated_at: '2024-01-18T14:30:00Z'
  },
  {
    id: 'ofe-3',
    empresa_id: 'emp-1',
    empresa: mockEmpresa,
    titulo: 'Personal de Aseo para Mall',
    categoria: 'Aseo',
    descripcion: 'Se requieren 3 personas para limpieza general de mall. Turnos rotativos.',
    region: 'Valparaíso',
    comuna: 'Viña del Mar',
    fecha_inicio: '2024-02-05T06:00:00Z',
    fecha_fin: '2024-04-05T22:00:00Z',
    jornada: 'full_time',
    horario: '06:00 - 22:00 (rotativo)',
    remuneration: { monto: 18000, forma_pago: 'hora' },
    tipo_contrato: 'PLAZO_FIJO',
    requisitos: {
      certificaciones: ['Manejo de Alimentos'],
      experiencia_min: 0,
      movilizacion: true,
      renta_max: 25000
    },
    estado: 'CON_CANDIDATOS',
    score_promedio: 72.8,
    created_at: '2024-01-15T09:00:00Z',
    updated_at: '2024-01-19T11:00:00Z'
  },
  {
    id: 'ofe-4',
    empresa_id: 'emp-1',
    empresa: mockEmpresa,
    titulo: 'Temporero para Faena Agrícola',
    categoria: 'Temporero',
    descripcion: 'Cosecha de frutas en fundo located en Rancagua. Incluye alimentación y transporte.',
    region: "O'Higgins",
    comuna: 'Rancagua',
    fecha_inicio: '2024-03-01T07:00:00Z',
    fecha_fin: '2024-05-30T18:00:00Z',
    jornada: 'full_time',
    horario: '07:00 - 18:00',
    remuneration: { monto: 20000, forma_pago: 'jornada' },
    tipo_contrato: 'PLAZO_FIJO',
    requisitos: {
      certificaciones: [],
      experiencia_min: 0,
      movilizacion: false,
      renta_max: 22000
    },
    estado: 'ABIERTA',
    score_promedio: 65.3,
    created_at: '2024-01-22T16:00:00Z',
    updated_at: '2024-01-22T16:00:00Z'
  },
  {
    id: 'ofe-5',
    empresa_id: 'emp-1',
    empresa: mockEmpresa,
    titulo: 'Niñera para Familia',
    categoria: 'Niñera',
    descripcion: 'Cuidado de 2 niños (3 y 6 años) en domicilio familiar. Tardes de Lunes a Jueves.',
    region: 'Metropolitana',
    comuna: 'La Florida',
    fecha_inicio: '2024-02-01T14:00:00Z',
    fecha_fin: null,
    jornada: 'parcial',
    horario: '14:00 - 20:00',
    remuneration: { monto: 400000, forma_pago: 'mes' },
    tipo_contrato: 'HONORARIOS',
    requisitos: {
      certificaciones: ['Primeros Auxilios'],
      experiencia_min: 1,
      movilizacion: false,
      renta_max: 450000
    },
    estado: 'ABIERTA',
    score_promedio: 88.9,
    created_at: '2024-01-21T11:30:00Z',
    updated_at: '2024-01-21T11:30:00Z'
  }
]

export const mockPostulaciones: Postulacion[] = [
  {
    id: 'pos-1',
    oferta_id: 'ofe-1',
    trabajador_id: 'tra-1',
    score_match: 95,
    mensaje: 'Tengo experiencia en eventos corporativos y cuento con certificación OS10 vigente.',
    estado: 'PENDIENTE',
    created_at: '2024-01-21T10:00:00Z',
    updated_at: '2024-01-21T10:00:00Z',
    oferta: mockOfertas[0],
    trabajador: mockTrabajador
  },
  {
    id: 'pos-2',
    oferta_id: 'ofe-2',
    trabajador_id: 'tra-1',
    score_match: 82,
    mensaje: null,
    estado: 'ACEPTADO',
    created_at: '2024-01-19T15:00:00Z',
    updated_at: '2024-01-20T09:00:00Z',
    oferta: mockOfertas[1],
    trabajador: mockTrabajador
  },
  {
    id: 'pos-3',
    oferta_id: 'ofe-5',
    trabajador_id: 'tra-1',
    score_match: 75,
    mensaje: 'Me encantan los niños y tengo experiencia cuidando a mis sobrinos.',
    estado: 'RECHAZADO',
    created_at: '2024-01-18T12:00:00Z',
    updated_at: '2024-01-19T08:00:00Z',
    oferta: mockOfertas[4],
    trabajador: mockTrabajador
  }
]

export const mockCandidatos = [
  {
    id: 'tra-1',
    nombre_completo: 'Juan Carlos Pérez Muñoz',
    region: 'Metropolitana',
    comuna: 'Maipú',
    movilizacion_propia: true,
    certificaciones: ['OS10', 'Primeros Auxilios'],
    score: 95,
    disponibilidad: 'Lunes a Viernes - Mañana/Tarde',
    pretension: '$500.000 - $800.000/mes'
  },
  {
    id: 'tra-2',
    nombre_completo: 'María Elena Rodríguez',
    region: 'Metropolitana',
    comuna: 'Las Condes',
    movilizacion_propia: true,
    certificaciones: ['OS10'],
    score: 88,
    disponibilidad: 'Lunes a Domingo - Full time',
    pretension: '$550.000 - $750.000/mes'
  },
  {
    id: 'tra-3',
    nombre_completo: 'Carlos Andrés López',
    region: 'Metropolitana',
    comuna: 'Providencia',
    movilizacion_propia: false,
    certificaciones: ['OS10', 'Primeros Auxilios'],
    score: 82,
    disponibilidad: 'Lunes a Sábado - Tarde/Noche',
    pretension: '$600.000 - $850.000/mes'
  },
  {
    id: 'tra-4',
    nombre_completo: 'Ana María Silva',
    region: 'Valparaíso',
    comuna: 'Viña del Mar',
    movilizacion_propia: true,
    certificaciones: [],
    score: 65,
    disponibilidad: 'Lunes a Viernes - Mañana',
    pretension: '$450.000 - $600.000/mes'
  },
  {
    id: 'tra-5',
    nombre_completo: 'Pedro Pablo Muñoz',
    region: 'Metropolitana',
    comuna: 'Santiago',
    movilizacion_propia: true,
    certificaciones: ['OS10'],
    score: 78,
    disponibilidad: 'Lunes a Domingo - Full time',
    pretension: '$700.000 - $900.000/mes'
  }
]
