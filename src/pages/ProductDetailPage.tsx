import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ShoppingCart, ShieldCheck, Truck, RefreshCw } from 'lucide-react'
import { products } from '@/data/products'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ProductRating } from '@/components/ui/ProductRating'
import { PriceDisplay } from '@/components/ui/PriceDisplay'
import { QuantitySelector } from '@/components/ui/QuantitySelector'
import { ProductCard } from '@/components/product/ProductCard'
import { useCartStore } from '@/store/cartStore'
import { cn } from '@/utils/cn'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  const product = products.find((p) => p.slug === slug)

  const relatedProducts = useMemo(() => {
    if (!product) return []
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  }, [product])

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Produto não encontrado</h2>
        <p className="text-gray-500 mb-6">O produto que você procura não está disponível.</p>
        <Link to="/produtos">
          <Button>Ver todos os produtos</Button>
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/produtos" className="hover:text-primary-600 transition-colors">Produtos</Link>
        <span>/</span>
        <Link to={`/produtos?categoria=${product.category}`} className="hover:text-primary-600 transition-colors">
          {product.categoryName}
        </Link>
        <span className="text-gray-600 truncate hidden sm:block">/ {product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    'w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer',
                    selectedImage === i
                      ? 'border-primary-500 ring-2 ring-primary-200'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="default">{product.brand}</Badge>
              {product.badge && <Badge variant="promotion">{product.badge}</Badge>}
              {product.isBestSeller && <Badge variant="warning">Mais Vendido</Badge>}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>
          </div>

          <ProductRating rating={product.rating} reviews={product.reviews} />

          <PriceDisplay price={product.price} promotionalPrice={product.promotionalPrice} size="lg" />

          {product.promotionalPrice && (
            <p className="text-sm text-green-600 font-medium">
              Economize R$ {(product.price - product.promotionalPrice).toFixed(2)} na compra deste produto!
            </p>
          )}

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Quantity + Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <QuantitySelector
              quantity={quantity}
              onIncrease={() => setQuantity((q) => Math.min(q + 1, 99))}
              onDecrease={() => setQuantity((q) => Math.max(q - 1, 1))}
            />
            <Button
              size="lg"
              onClick={handleAddToCart}
              className={cn(
                'flex-1 transition-all',
                addedToCart && 'bg-green-600 hover:bg-green-700'
              )}
            >
              {addedToCart ? (
                'Adicionado! ✓'
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Adicionar ao carrinho
                </>
              )}
            </Button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Truck className="w-4 h-4 text-primary-500 shrink-0" />
              Frete Grátis
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-primary-500 shrink-0" />
              Compra Segura
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <RefreshCw className="w-4 h-4 text-primary-500 shrink-0" />
              Devolução Fácil
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Produtos Relacionados</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
