'use client'

import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { mockEmpresa, mockUser, mockOfertas, mockCandidatos } from '@/lib/mock-data'
import { Briefcase, Users, TrendingUp, Calendar, Plus, ArrowRight, MapPin, Star, CheckCircle, Clock } from 'lucide-react'
import { formatCurrency } from '@/utils/helpers'

export default function EmpresaDashboardDemo() {
  const stats = {
    ofertasActivas: mockOfertas.filter(o => o.estado === 'ABIERTA').length,
    postulacionesRecibidas: 23,
    trabajadoresContratados: 12
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            ¡Bienvenido, {mockEmpresa.razon_social}!
          </h1>
          <p className="text-gray-600">Panel de control de tu empresa</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="p-3 bg-primary-100 rounded-lg">
                <Briefcase className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.ofertasActivas}</p>
                <p className="text-sm text-gray-500">Ofertas activas</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.postulacionesRecibidas}</p>
                <p className="text-sm text-gray-500">Postulaciones</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.trabajadoresContratados}</p>
                <p className="text-sm text-gray-500">Contratados</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 py-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{mockEmpresa.plan}</p>
                <p className="text-sm text-gray-500">{mockEmpresa.publicaciones_usadas}/20 publicaciones</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Ofertas Recientes</CardTitle>
                <Link href="/empresa/ofertas">
                  <Button variant="ghost" size="sm">
                    Ver todas <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockOfertas.slice(0, 3).map((oferta) => (
                    <div key={oferta.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{oferta.titulo}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant={oferta.estado === 'ABIERTA' ? 'success' : oferta.estado === 'CON_CANDIDATOS' ? 'warning' : 'default'}>
                              {oferta.estado === 'ABIERTA' ? 'Activa' : oferta.estado === 'CON_CANDIDATOS' ? 'Con candidatos' : oferta.estado}
                            </Badge>
                            <span className="text-sm text-gray-500">{oferta.categoria}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {oferta.comuna}
                            </span>
                            <span>{formatCurrency(oferta.remuneration.monto)}/{oferta.remuneration.forma_pago}</span>
                          </div>
                        </div>
                        <Link href={`/empresa/ofertas/${oferta.id}`}>
                          <Button variant="outline" size="sm">Ver</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Últimos Candidatos</CardTitle>
                <Link href="/empresa/candidatos">
                  <Button variant="ghost" size="sm">
                    Ver todos <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCandidatos.slice(0, 3).map((candidato) => (
                    <div key={candidato.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-700 font-semibold">
                          {candidato.nombre_completo.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{candidato.nombre_completo}</h3>
                        <p className="text-sm text-gray-500">{candidato.comuna}, {candidato.region}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded-full">
                        <Star className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-700">{candidato.score}%</span>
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
                  <Link href="/empresa/ofertas/nueva" className="block">
                    <Button className="w-full justify-start" size="lg">
                      <Plus className="w-5 h-5 mr-2" />
                      Publicar nueva oferta
                    </Button>
                  </Link>
                  <Link href="/empresa/candidatos" className="block">
                    <Button variant="outline" className="w-full justify-start" size="lg">
                      <Users className="w-5 h-5 mr-2" />
                      Buscar candidatos
                    </Button>
                  </Link>
                  <Link href="/empresa/perfil" className="block">
                    <Button variant="outline" className="w-full justify-start" size="lg">
                      <Briefcase className="w-5 h-5 mr-2" />
                      Editar perfil empresa
                    </Button>
                  </Link>
                  <Link href="/empresa/suscripcion" className="block">
                    <Button variant="outline" className="w-full justify-start" size="lg">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Ver planes de suscripción
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actividad Reciente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Nueva postulación</p>
                      <p className="text-xs text-gray-500">Juan Pérez postuló a Guardia de Seguridad</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Clock className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Candidatos revisados</p>
                      <p className="text-xs text-gray-500">5 candidatos para Conserje</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <Users className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Matching completado</p>
                      <p className="text-xs text-gray-500">8 nuevos candidatos encontrados</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
