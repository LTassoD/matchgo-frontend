'use client'

import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Menu, X, Bell } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const { user, isAuthenticated, signOut } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Match&Go</span>
            </Link>

            {isAuthenticated && (
              <div className="hidden md:flex items-center gap-6">
                {user?.tipo === 'EMPRESA' ? (
                  <>
                    <Link href="/empresa/dashboard" className="text-gray-600 hover:text-primary-600">
                      Dashboard
                    </Link>
                    <Link href="/empresa/ofertas" className="text-gray-600 hover:text-primary-600">
                      Mis Ofertas
                    </Link>
                    <Link href="/empresa/candidatos" className="text-gray-600 hover:text-primary-600">
                      Candidatos
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/trabajador/dashboard" className="text-gray-600 hover:text-primary-600">
                      Dashboard
                    </Link>
                    <Link href="/trabajador/ofertas" className="text-gray-600 hover:text-primary-600">
                      Ofertas
                    </Link>
                    <Link href="/trabajador/postulaciones" className="text-gray-600 hover:text-primary-600">
                      Mis Postulaciones
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <button className="p-2 text-gray-600 hover:text-primary-600 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
                </button>
                <div className="flex items-center gap-3">
                  <Avatar name={user?.nombre || user?.email || 'User'} src={user?.avatar_url} size="sm" />
                  <div className="hidden md:block">
                    <p className="text-sm font-medium text-gray-900">{user?.nombre || 'Usuario'}</p>
                    <p className="text-xs text-gray-500">{user?.tipo === 'EMPRESA' ? 'Empresa' : 'Trabajador'}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={signOut}>
                  Salir
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">Iniciar Sesión</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Registrarse</Button>
                </Link>
              </>
            )}

            <button
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && isAuthenticated && (
          <div className="md:hidden py-4 border-t">
            {user?.tipo === 'EMPRESA' ? (
              <div className="flex flex-col gap-3">
                <Link href="/empresa/dashboard" className="text-gray-600 hover:text-primary-600 py-2">
                  Dashboard
                </Link>
                <Link href="/empresa/ofertas" className="text-gray-600 hover:text-primary-600 py-2">
                  Mis Ofertas
                </Link>
                <Link href="/empresa/candidatos" className="text-gray-600 hover:text-primary-600 py-2">
                  Candidatos
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <Link href="/trabajador/dashboard" className="text-gray-600 hover:text-primary-600 py-2">
                  Dashboard
                </Link>
                <Link href="/trabajador/ofertas" className="text-gray-600 hover:text-primary-600 py-2">
                  Ofertas
                </Link>
                <Link href="/trabajador/postulaciones" className="text-gray-600 hover:text-primary-600 py-2">
                  Mis Postulaciones
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}
