'use client'

import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { mockTrabajador, mockUserTrabajador, mockOfertas, mockPostulaciones } from '@/lib/mock-data'
import { Briefcase, Clock, CheckCircle, ArrowRight, MapPin, DollarSign, Star, User, Settings } from 'lucide-react'
import { formatCurrency } from '@/utils/helpers'

export default function TrabajadorDashboardDemo() {
  const stats = {
    ofertasDisponibles: mockOfertas.filter(o => o.estado === 'ABIERTA').length,
    postulacionesPendientes: mockPostulaciones.filter(p => p.estado === 'PENDIENTE').length,
    postulacionesAceptadas: mockPostulaciones.filter(p => p.estado === 'ACEPTADO').length
  }

  const ofertasCompatibles = mockOfertas
    .filter(o => o.estado === 'ABIERTA')
    .sort((a, b) => (b.score_promedio || 0) - (a.score_promedio || 0))
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            ¡Hola, {mockTrabajador.nombre_completo.split(' ')[0]}!
          </h1>
          <p className="text-gray-600">Encuentra tu próximo trabajo temporal</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="p-3 bg-primary-100 rounded-lg">
                <Briefcase className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.ofertasDisponibles}</p>
                <p className="text-sm text-gray-500">Ofertas disponibles</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.postulacionesPendientes}</p>
                <p className="text-sm text-gray-500">Postulaciones pendientes</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.postulacionesAceptadas}</p>
                <p className="text-sm text-gray-500">Aceptadas</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Ofertas Recomendadas para Ti</CardTitle>
                <Link href="/trabajador/ofertas">
                  <Button variant="ghost" size="sm">
                    Ver todas <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ofertasCompatibles.map((oferta) => (
                    <div key={oferta.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{oferta.titulo}</h3>
                            <Badge variant={(oferta.score_promedio || 0) >= 80 ? 'success' : (oferta.score_promedio || 0) >= 60 ? 'warning' : 'default'}>
                              <Star className="w-3 h-3 mr-1" />
                              {Math.round(oferta.score_promedio || 0)}% match
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{oferta.empresa?.razon_social}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {oferta.comuna}, {oferta.region}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {formatCurrency(oferta.remuneration.monto)}/{oferta.remuneration.forma_pago}
                            </span>
                            <span className="bg-gray-200 px-2 py-0.5 rounded text-xs">{oferta.tipo_contrato === 'PLAZO_FIJO' ? 'Contrato' : 'Honorarios'}</span>
                          </div>
                        </div>
                        <Link href={`/trabajador/ofertas/${oferta.id}`}>
                          <Button size="sm">Ver</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Mis Postulaciones</CardTitle>
                <Link href="/trabajador/postulaciones">
                  <Button variant="ghost" size="sm">
                    Ver todas <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPostulaciones.map((postulacion) => (
                    <div key={postulacion.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{postulacion.oferta?.titulo}</h3>
                          <p className="text-sm text-gray-500">{postulacion.oferta?.empresa?.razon_social}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant={
                              postulacion.estado === 'ACEPTADO' ? 'success' : 
                              postulacion.estado === 'RECHAZADO' ? 'error' : 'warning'
                            }>
                              {postulacion.estado === 'ACEPTADO' ? 'Aceptada' : 
                               postulacion.estado === 'RECHAZADO' ? 'Rechazada' : 'Pendiente'}
                            </Badge>
                            <span className="text-xs text-gray-400">
                              Score: {postulacion.score_match}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Link href="/trabajador/ofertas" className="block">
                    <Button className="w-full justify-start" size="lg">
                      <Briefcase className="w-5 h-5 mr-2" />
                      Ver ofertas
                    </Button>
                  </Link>
                  <Link href="/trabajador/postulaciones" className="block">
                    <Button variant="outline" className="w-full justify-start" size="lg">
                      <Clock className="w-5 h-5 mr-2" />
                      Mis postulaciones
                    </Button>
                  </Link>
                  <Link href="/trabajador/perfil" className="block">
                    <Button variant="outline" className="w-full justify-start" size="lg">
                      <User className="w-5 h-5 mr-2" />
                      Editar perfil
                    </Button>
                  </Link>
                  <Link href="/trabajador/ajustes" className="block">
                    <Button variant="outline" className="w-full justify-start" size="lg">
                      <Settings className="w-5 h-5 mr-2" />
                      Configuración
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tu Perfil</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Ubicación</p>
                    <p className="font-medium">{mockTrabajador.comuna}, {mockTrabajador.region}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Pretensión de renta</p>
                    <p className="font-medium">
                      {formatCurrency(mockTrabajador.pretension_renta.min)} - {formatCurrency(mockTrabajador.pretension_renta.max)}/mes
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Movilización</p>
                    <p className="font-medium">{mockTrabajador.movilizacion_propia ? 'Sí tiene' : 'No tiene'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Disponibilidad</p>
                    <p className="font-medium text-sm">
                      {mockTrabajador.disponibilidad.dias.join(', ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Certificaciones</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {mockTrabajador.certificaciones.map((cert, i) => (
                        <Badge key={i} variant="info">{cert.nombre}</Badge>
                      ))}
                    </div>
                  </div>
                  <Link href="/trabajador/perfil">
                    <Button variant="outline" size="sm" className="w-full mt-2">
                      Completar perfil
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary-50 border-primary-200">
              <CardContent className="py-4">
                <h4 className="font-semibold text-primary-900 mb-2">¿Quieres más matches?</h4>
                <p className="text-sm text-primary-700 mb-3">
                  Agrega más certificaciones y completa tu disponibilidad para mejorar tu perfil.
                </p>
                <Link href="/trabajador/perfil">
                  <Button size="sm" variant="primary" className="bg-primary-600 hover:bg-primary-700">
                    Actualizar perfil
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
