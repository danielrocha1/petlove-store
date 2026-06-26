import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, ShoppingBag, ArrowLeft, ArrowRight, Truck, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { QuantitySelector } from '@/components/ui/QuantitySelector'
import { PriceDisplay } from '@/components/ui/PriceDisplay'
import { useCartStore } from '@/store/cartStore'

export function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getTotal } = useCartStore()

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal >= 149.9 ? 0 : 19.9
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto"
        >
          <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Seu carrinho está vazio</h2>
          <p className="text-gray-500 mb-8">
            Que tal explorar nossos produtos e encontrar algo especial para seu pet?
          </p>
          <Link to="/produtos">
            <Button size="lg">
              Ver produtos
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Link to="/produtos" className="text-sm text-gray-500 hover:text-primary-600 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Continuar comprando
        </Link>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
        Carrinho de Compras ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const itemPrice = item.product.promotionalPrice ?? item.product.price
            return (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4"
              >
                <Link to={`/produto/${item.product.slug}`} className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <div className="min-w-0">
                      <Link
                        to={`/produto/${item.product.slug}`}
                        className="font-medium text-gray-900 text-sm sm:text-base line-clamp-1 hover:text-primary-600 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-gray-400 mt-0.5">{item.product.brand}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-1.5 hover:bg-red-50 rounded-lg transition-colors shrink-0 ml-2 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3 sm:mt-4 flex-wrap gap-2">
                    <QuantitySelector
                      quantity={item.quantity}
                      onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
                      onDecrease={() => updateQuantity(item.product.id, item.quantity - 1)}
                      size="sm"
                    />
                    <PriceDisplay
                      price={item.price}
                      promotionalPrice={item.product.promotionalPrice}
                      size="default"
                    />
                  </div>

                  <p className="text-xs text-gray-400 mt-2">
                    Subtotal: <span className="font-medium text-gray-700">R$ {(itemPrice * item.quantity).toFixed(2)}</span>
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Resumo do Pedido</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium text-gray-900">R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Frete</span>
                {shipping === 0 ? (
                  <span className="text-green-600 font-medium">Grátis</span>
                ) : (
                  <span className="font-medium text-gray-900">R$ {shipping.toFixed(2)}</span>
                )}
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">
                  Adicione mais R$ {(149.9 - subtotal).toFixed(2)} para frete grátis
                </p>
              )}
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between text-base">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-primary-700 text-lg">R$ {total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  em até 12x de R$ {(total / 12).toFixed(2)} sem juros
                </p>
              </div>
            </div>

            <Link to="/checkout" className="block mt-6">
              <Button size="lg" className="w-full">
                Finalizar compra
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>

            <div className="mt-4 space-y-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary-500" />
                Frete Grátis acima de R$ 149,90
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary-500" />
                Compra 100% segura
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
