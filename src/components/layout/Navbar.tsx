import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  PawPrint,
  ChevronDown,
} from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useSearchStore } from '@/store/searchStore'
import { categories } from '@/data/products'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

export function Navbar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isSearchFocused, setSearchFocused] = useState(false)
  const [isCategoryOpen, setCategoryOpen] = useState(false)

  const { searchQuery, setSearchQuery } = useSearchStore()
  const getItemCount = useCartStore((s) => s.getItemCount)
  const navigate = useNavigate()

  const itemCount = getItemCount()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/produtos?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <>
      <div className="bg-primary-700 text-white text-xs text-center py-2 px-4 font-medium">
        <span className="animate-pulse">🚚</span> Frete grátis para compras acima de R$ 149,90
      </div>

      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="bg-primary-600 rounded-xl p-1.5">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 hidden sm:block">
                Vira-<span className="text-primary-600">Lata</span>
              </span>
            </Link>

            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-lg mx-4">
              <div className={cn(
                'relative w-full transition-all duration-200',
                isSearchFocused && 'scale-[1.02]'
              )}>
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className={cn(
                    'w-full h-11 pl-10 pr-4 rounded-xl border bg-gray-50 text-sm',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white focus:border-primary-400',
                    'transition-all duration-200',
                    isSearchFocused ? 'border-primary-400 bg-white' : 'border-gray-200'
                  )}
                />
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700"
              >
                <User className="w-5 h-5" />
                <span className="hidden lg:block">Entrar</span>
              </Link>

              <Link
                to="/carrinho"
                className="relative p-2.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-gray-700" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-primary-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Desktop Categories */}
          <div className="hidden lg:flex items-center gap-1 pb-2">
            <div
              className="relative"
              onMouseEnter={() => setCategoryOpen(true)}
              onMouseLeave={() => setCategoryOpen(false)}
            >
              <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer">
                Categorias <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence>
                {isCategoryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/produtos?categoria=${cat.slug}`}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link to="/produtos" className="px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors">
              Todos os Produtos
            </Link>
            <Link to="/produtos?categoria=racao" className="px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors">
              Ração
            </Link>
            <Link to="/produtos?categoria=brinquedos" className="px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors">
              Brinquedos
            </Link>
            <Link to="/produtos?categoria=higiene" className="px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors">
              Higiene
            </Link>
            <Link to="/produtos?categoria=acessorios" className="px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors">
              Acessórios
            </Link>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden px-0 pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </form>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 border-b">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                  <PawPrint className="w-6 h-6 text-primary-600" />
                  <span className="font-bold text-lg">Vira-Lata</span>
                </Link>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 space-y-1">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium"
                >
                  Início
                </Link>
                <Link
                  to="/produtos"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium"
                >
                  Todos os Produtos
                </Link>
                <div className="border-t my-2" />
                <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Categorias</p>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/produtos?categoria=${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-700"
                  >
                    {cat.name}
                  </Link>
                ))}
                <div className="border-t my-2" />
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium"
                >
                  <User className="w-5 h-5" /> Minha Conta
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
