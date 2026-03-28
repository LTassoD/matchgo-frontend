import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Match&Go - Conecta empresas con trabajadores temporales',
  description: 'Plataforma de matching entre empresas con trabajos ocasionales y trabajadores buscando empleo temporal en Chile.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
