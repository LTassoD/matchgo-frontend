'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { useAuth } from '@/hooks/useAuth'
import { Building2, User } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { signInWithGoogle, isLoading } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [tipoSeleccionado, setTipoSeleccionado] = useState<'EMPRESA' | 'TRABAJADOR' | null>(
    searchParams.get('tipo') as 'EMPRESA' | 'TRABAJADOR' | null
  )

  const handleGoogleSignIn = async () => {
    if (!tipoSeleccionado) {
      setError('Por favor selecciona si eres empresa o trabajador')
      return
    }
    
    setError(null)
    try {
      const { error } = await signInWithGoogle(tipoSeleccionado)
      if (error) {
        setError(error)
      }
    } catch (e) {
      setError('Error al iniciar sesión con Google')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">M</span>
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Crear Cuenta</h1>
          <p className="text-gray-600 mt-2">Únete a Match&Go hoy mismo</p>
        </div>

        <Card variant="bordered">
          <CardHeader>
            <CardTitle>¿Cómo quieres registrarte?</CardTitle>
            <CardDescription>
              Selecciona el tipo de cuenta que mejor te describa
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => setTipoSeleccionado('EMPRESA')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  tipoSeleccionado === 'EMPRESA'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Building2 className={`w-8 h-8 mx-auto mb-2 ${
                  tipoSeleccionado === 'EMPRESA' ? 'text-primary-600' : 'text-gray-400'
                }`} />
                <p className={`font-medium ${
                  tipoSeleccionado === 'EMPRESA' ? 'text-primary-600' : 'text-gray-700'
                }`}>
                  Empresa
                </p>
                <p className="text-xs text-gray-500 mt-1">Publicar ofertas</p>
              </button>

              <button
                onClick={() => setTipoSeleccionado('TRABAJADOR')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  tipoSeleccionado === 'TRABAJADOR'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <User className={`w-8 h-8 mx-auto mb-2 ${
                  tipoSeleccionado === 'TRABAJADOR' ? 'text-primary-600' : 'text-gray-400'
                }`} />
                <p className={`font-medium ${
                  tipoSeleccionado === 'TRABAJADOR' ? 'text-primary-600' : 'text-gray-700'
                }`}>
                  Trabajador
                </p>
                <p className="text-xs text-gray-500 mt-1">Buscar empleos</p>
              </button>
            </div>

            <Button
              size="lg"
              className="w-full"
              onClick={handleGoogleSignIn}
              isLoading={isLoading}
              disabled={!tipoSeleccionado}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuar con Google
            </Button>

            <div className="mt-6 text-center text-sm text-gray-600">
              ¿Ya tienes cuenta?{' '}
              <Link href="/login" className="text-primary-600 hover:underline font-medium">
                Inicia sesión
              </Link>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-gray-500 mt-4">
          Al registrarte, aceptas nuestros{' '}
          <Link href="#" className="text-primary-600 hover:underline">
            Términos y Condiciones
          </Link>{' '}
          y{' '}
          <Link href="#" className="text-primary-600 hover:underline">
            Política de Privacidad
          </Link>
        </p>
      </div>
    </div>
  )
}
