import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold">Match&Go</span>
            </div>
            <p className="text-gray-400 text-sm">
              Conectando empresas con trabajadores temporales de forma rápida y eficiente.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Para Empresas</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/register?tipo=EMPRESA" className="hover:text-white">Publicar ofertas</Link></li>
              <li><Link href="/empresa/suscripcion" className="hover:text-white">Planes y precios</Link></li>
              <li><Link href="#" className="hover:text-white">Cómo funciona</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Para Trabajadores</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/register?tipo=TRABAJADOR" className="hover:text-white">Crear perfil</Link></li>
              <li><Link href="/trabajador/ofertas" className="hover:text-white">Ver ofertas</Link></li>
              <li><Link href="#" className="hover:text-white">Consejos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-white">Términos y condiciones</Link></li>
              <li><Link href="#" className="hover:text-white">Política de privacidad</Link></li>
              <li><Link href="#" className="hover:text-white">Contacto</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Match&Go. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
