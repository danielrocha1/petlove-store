import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart } from 'lucide-react'
import type { Product } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProductRating } from '@/components/ui/ProductRating'
import { PriceDisplay } from '@/components/ui/PriceDisplay'
import { useCartStore } from '@/store/cartStore'
import { cn } from '@/utils/cn'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-primary-100 hover:shadow-lg transition-all duration-300"
    >
      <Link to={`/produto/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.badge && (
            <div className="absolute top-3 left-3">
              <Badge variant="promotion">{product.badge}</Badge>
            </div>
          )}
          {product.isBestSeller && (
            <div className="absolute top-3 right-3">
              <Badge variant="warning">Mais Vendido</Badge>
            </div>
          )}
          <button
            className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white cursor-pointer"
            onClick={(e) => {
              e.preventDefault()
            }}
          >
            <Heart className="w-4 h-4 text-gray-600 hover:text-red-500 transition-colors" />
          </button>
        </div>
      </Link>

      <div className="p-4 space-y-2.5">
        <Link to={`/produto/${product.slug}`}>
          <h3 className="font-medium text-gray-900 text-sm line-clamp-2 leading-snug min-h-[2.5rem] hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <ProductRating rating={product.rating} reviews={product.reviews} size="sm" />

        <PriceDisplay
          price={product.price}
          promotionalPrice={product.promotionalPrice}
          size="default"
        />

        <motion.div whileTap={{ scale: 0.97 }}>
          <Button
            onClick={() => addItem(product)}
            className="w-full"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4" />
            Adicionar ao carrinho
          </Button>
        </motion.div>
      </div>
    </motion.div>
  )
}
