'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useAuth } from '@/hooks/useAuth'
import { Briefcase, Clock, CheckCircle, User, ArrowRight, MapPin, DollarSign } from 'lucide-react'
import { formatCurrency } from '@/utils/helpers'

export default function TrabajadorDashboard() {
  const { user, trabajador } = useAuth()
  const [stats] = useState({
    ofertasDisponibles: 24,
    postulacionesPendientes: 3,
    postulacionesAceptadas: 5
  })

  const ofertasRecientes = [
    {
      id: '1',
      titulo: 'Guardia para evento masivo',
      empresa: 'Seguridad Chile',
      region: 'Santiago',
      comuna: 'Las Condes',
      salario: 25000,
      tipo: 'jornada',
      match: 95
    },
    {
      id: '2',
      titulo: 'Conserje para edificio',
      empresa: 'Inmobiliaria Sur',
      region: 'Santiago',
      comuna: 'La Florida',
      salario: 600000,
      tipo: 'mes',
      match: 88
    },
    {
      id: '3',
      titulo: 'Aseador para mall',
      empresa: 'Retail Center',
      region: 'Valparaíso',
      comuna: 'Viña del Mar',
      salario: 18000,
      tipo: 'hora',
      match: 75
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            ¡Hola, {trabajador?.nombre_completo || user?.nombre}!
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
                <p className="text-sm text-gray-500">Pendientes</p>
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
                  {ofertasRecientes.map((oferta) => (
                    <div key={oferta.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{oferta.titulo}</h3>
                            <Badge variant={oferta.match >= 90 ? 'success' : oferta.match >= 70 ? 'warning' : 'default'}>
                              {oferta.match}% match
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{oferta.empresa}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {oferta.comuna}, {oferta.region}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {formatCurrency(oferta.salario)}/{oferta.tipo}
                            </span>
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
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tu Perfil</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Región</p>
                    <p className="font-medium">{trabajador?.region || 'No configurada'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Pretensión de renta</p>
                    <p className="font-medium">
                      {trabajador?.pretension_renta?.min 
                        ? `${formatCurrency(trabajador.pretension_renta.min)} - ${formatCurrency(trabajador.pretension_renta.max)}` 
                        : 'No configurada'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Certificaciones</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {trabajador?.certificaciones && (trabajador.certificaciones as any[])?.length > 0 ? (
                        (trabajador.certificaciones as any[]).map((cert, i) => (
                          <Badge key={i} variant="info">{cert.nombre}</Badge>
                        ))
                      ) : (
                        <p className="text-sm text-gray-400">Sin certificaciones</p>
                      )}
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
          </div>
        </div>
      </main>
    </div>
  )
}
