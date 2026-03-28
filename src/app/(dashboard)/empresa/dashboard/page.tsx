'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useAuth } from '@/hooks/useAuth'
import { Briefcase, Users, TrendingUp, Calendar, Plus, ArrowRight } from 'lucide-react'
import { formatCurrency } from '@/utils/helpers'

export default function EmpresaDashboard() {
  const { user, empresa } = useAuth()
  const [stats, setStats] = useState({
    ofertasActivas: 0,
    postulacionesRecibidas: 0,
    trabajadoresContratados: 0
  })

  useEffect(() => {
    setStats({
      ofertasActivas: 3,
      postulacionesRecibidas: 12,
      trabajadoresContratados: 8
    })
  }, [])

  const diasRestantesTrial = empresa?.fecha_trial_fin
    ? Math.max(0, Math.ceil((new Date(empresa.fecha_trial_fin).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            ¡Bienvenido, {empresa?.razon_social || user?.nombre}!
          </h1>
          <p className="text-gray-600">Panel de control de tu empresa</p>
        </div>

        {empresa?.plan === 'TRIAL' && diasRestantesTrial > 0 && (
          <Card variant="bordered" className="mb-8 border-primary-200 bg-primary-50">
            <CardContent className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold text-primary-900">
                  Período de prueba activo
                </p>
                <p className="text-sm text-primary-700">
                  Te quedan <strong>{diasRestantesTrial}</strong> días gratis con el plan Profesional
                </p>
              </div>
              <Link href="/empresa/suscripcion">
                <Button size="sm">Contratar ahora</Button>
              </Link>
            </CardContent>
          </Card>
        )}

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
                <p className="text-sm font-medium text-gray-900">
                  {empresa?.plan === 'TRIAL' ? 'Plan Trial' : empresa?.plan}
                </p>
                <p className="text-sm text-gray-500">
                  {empresa?.publicaciones_usadas || 0}/{
                    empresa?.plan === 'BASICO' ? 5 : empresa?.plan === 'PROFESIONAL' ? 20 : '∞'
                  } publicaciones
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Guardia para evento - Construcción {i}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="info">Activa</Badge>
                        <span className="text-sm text-gray-500">5 postulaciones</span>
                      </div>
                    </div>
                    <Link href={`/empresa/ofertas/${i}`}>
                      <Button variant="outline" size="sm">Ver</Button>
                    </Link>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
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
        </div>
      </main>
    </div>
  )
}
