'use client'

import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { Briefcase, Users, Zap, Shield, MapPin, Clock } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Conecta empresas con <span className="text-primary-200">trabajadores temporales</span> en minutos
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Match&Go une a empresas que buscan trabajadores ocasionales con personas que buscan complementar sus ingresos. Rápido, fácil y sin comisiones ocultas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register?tipo=EMPRESA">
                  <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50 w-full sm:w-auto">
                    Soy Empresa
                  </Button>
                </Link>
                <Link href="/register?tipo=TRABAJADOR">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                    Busco Trabajo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary-600">2,500+</p>
                <p className="text-gray-600">Empresas registradas</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary-600">15,000+</p>
                <p className="text-gray-600">Trabajadores activos</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary-600">50,000+</p>
                <p className="text-gray-600">Trabajos realizados</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary-600">98%</p>
                <p className="text-gray-600">Satisfacción</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                ¿Por qué elegir Match&Go?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                La forma más eficiente de conectar talento con oportunidades
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Matching Inteligente</h3>
                <p className="text-gray-600">
                  Nuestro algoritmo conecta empresas con trabajadores basándose en ubicación, experiencia, certificaciones y disponibilidad.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Rápido y Efectivo</h3>
                <p className="text-gray-600">
                  Publica una oferta y recibe candidatos cualificados en minutos. Sin esperas ni procesos complicados.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Cobertura Local</h3>
                <p className="text-gray-600">
                  Enfocado en la zona central de Chile: Región Metropolitana, Valparaíso y O&apos;Higgins.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Verificación de Perfiles</h3>
                <p className="text-gray-600">
                  Certificaciones verificadas como OS10 y SEC para garantizar la calidad del talento.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Briefcase className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Variedad de Trabajos</h3>
                <p className="text-gray-600">
                  Guardias, conserjes, temporeros, niñeras, personal de aseo y más.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Gratis para Trabajadores</h3>
                <p className="text-gray-600">
                  Los trabajadores pueden buscar y aplicar a ofertas sin ningún costo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Listo para comenzar?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Prueba Match&Go gratis durante 30 días. Sin compromiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register?tipo=EMPRESA">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50">
                  Crear cuenta gratis
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Categorías de Trabajo
              </h2>
              <p className="text-gray-600">
                Encuentra o publica trabajos en diversas categorías
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'Guardias', count: '1,200+' },
                { name: 'Conserjes', count: '850+' },
                { name: 'Temporeros', count: '2,100+' },
                { name: 'Aseo', count: '1,500+' },
                { name: 'Niñeras', count: '900+' },
                { name: 'Carga/Descarga', count: '750+' },
                { name: 'Electricistas', count: '400+' },
                { name: 'Otros', count: '1,800+' },
              ].map((cat) => (
                <div key={cat.name} className="bg-gray-50 rounded-lg p-4 text-center hover:bg-gray-100 transition-colors cursor-pointer">
                  <p className="font-semibold text-gray-900">{cat.name}</p>
                  <p className="text-sm text-gray-500">{cat.count} ofertas</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
