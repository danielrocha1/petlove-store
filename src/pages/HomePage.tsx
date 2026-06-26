import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HeroSection } from '@/components/home/HeroSection'
import { BenefitsSection } from '@/components/home/BenefitsSection'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { FAQSection } from '@/components/home/FAQSection'
import { CategoryCard } from '@/components/product/CategoryCard'
import { ProductCard } from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { categories, products } from '@/data/products'

const featuredProducts = products.filter((p) => p.isBestSeller).slice(0, 4)
const promotedProducts = products.filter((p) => p.isPromotion).slice(0, 4)

export function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Categorias</h2>
              <p className="text-gray-500 mt-1">Encontre tudo para seu pet</p>
            </div>
            <Link
              to="/produtos"
              className="hidden sm:flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              Ver todas <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {categories.map((cat, i) => (
              <CategoryCard key={cat.slug} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products - Best Sellers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Produtos mais vendidos</h2>
              <p className="text-gray-500 mt-1">Os favoritos dos nossos clientes</p>
            </div>
            <Link
              to="/produtos?ordenar=mais-vendidos"
              className="hidden sm:flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              Ver mais <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-8 sm:hidden"
          >
            <Link to="/produtos?ordenar=mais-vendidos">
              <Button variant="secondary">Ver todos os produtos</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Promoções especiais
              </h2>
              <p className="text-gray-500 mt-1">Aproveite os melhores descontos</p>
            </div>
            <Link
              to="/produtos?ordenar=menor-preco"
              className="hidden sm:flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              Ver ofertas <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {promotedProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <BenefitsSection />
      <ReviewsSection />
      <NewsletterSection />
      <FAQSection />
    </div>
  )
}
