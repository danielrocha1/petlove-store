import { Link } from 'react-router-dom'
import { PawPrint, Mail, Phone, MapPin, Camera, MessageCircle, Play } from 'lucide-react'

const footerLinks = {
  institucional: [
    { label: 'Sobre Nós', to: '#' },
    { label: 'Política de Privacidade', to: '#' },
    { label: 'Termos de Uso', to: '#' },
    { label: 'Trabalhe Conosco', to: '#' },
  ],
  ajuda: [
    { label: 'FAQ', to: '#' },
    { label: 'Trocas e Devoluções', to: '#' },
    { label: 'Prazo de Entrega', to: '#' },
    { label: 'Fale Conosco', to: '#' },
  ],
  categorias: [
    { label: 'Ração', to: '/produtos?categoria=racao' },
    { label: 'Brinquedos', to: '/produtos?categoria=brinquedos' },
    { label: 'Higiene', to: '/produtos?categoria=higiene' },
    { label: 'Acessórios', to: '/produtos?categoria=acessorios' },
    { label: 'Medicamentos', to: '/produtos?categoria=medicamentos' },
    { label: 'Camas', to: '/produtos?categoria=camas' },
    { label: 'Coleiras', to: '/produtos?categoria=coleiras' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary-600 rounded-xl p-1.5">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Vira-<span className="text-primary-400">Lata</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Tudo que seu pet precisa, em um só lugar. Produtos selecionados com amor e cuidado para o bem-estar do seu melhor amigo.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors" aria-label="Instagram">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors" aria-label="Facebook">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors" aria-label="YouTube">
                <Play className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-4 space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-400" />
                Rua dos Animais, 123 - São Paulo, SP
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-400" />
                (11) 99999-8888
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-400" />
                contato@viralatapet.com.br
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Institucional</h3>
            <ul className="space-y-2.5">
              {footerLinks.institucional.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Ajuda</h3>
            <ul className="space-y-2.5">
              {footerLinks.ajuda.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categorias</h3>
            <ul className="space-y-2.5">
              {footerLinks.categorias.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 Vira-Lata Pet Shop. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Compra Segura
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Produtos Originais
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
