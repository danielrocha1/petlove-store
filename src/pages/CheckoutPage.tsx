import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, Banknote, Barcode, CheckCircle, ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { PriceDisplay } from '@/components/ui/PriceDisplay'
import { useCartStore } from '@/store/cartStore'
import { cn } from '@/utils/cn'

const checkoutSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Telefone inválido'),
  cep: z.string().min(8, 'CEP inválido'),
  street: z.string().min(3, 'Rua é obrigatória'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(3, 'Bairro é obrigatório'),
  city: z.string().min(2, 'Cidade é obrigatória'),
  state: z.string().min(2, 'Estado é obrigatório'),
})

type CheckoutForm = z.infer<typeof checkoutSchema>

type PaymentMethod = 'card' | 'pix' | 'boleto'

export function CheckoutPage() {
  const navigate = useNavigate()
  const { items, getSubtotal, getTotal, clearCart } = useCartStore()
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix')
  const [isSuccess, setIsSuccess] = useState(false)

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal >= 149.9 ? 0 : 19.9

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  })

  const onSubmit = (data: CheckoutForm) => {
    setIsSuccess(true)
    clearCart()
  }

  if (items.length === 0 && !isSuccess) {
    navigate('/carrinho')
    return null
  }

  if (isSuccess) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Pedido Confirmado!</h2>
          <p className="text-gray-500 mb-2">Seu pedido foi recebido com sucesso.</p>
          <p className="text-sm text-gray-400 mb-8">Em breve você receberá um email com os detalhes da entrega.</p>
          <Button onClick={() => navigate('/')}>Voltar para loja</Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => navigate('/carrinho')} className="text-sm text-gray-500 hover:text-primary-600 transition-colors flex items-center gap-1 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Voltar ao carrinho
        </button>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Data */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-gray-900">Dados Pessoais</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  id="name"
                  label="Nome completo"
                  placeholder="Seu nome"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  id="email"
                  label="Email"
                  type="email"
                  placeholder="seu@email.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  id="phone"
                  label="Telefone"
                  placeholder="(11) 99999-8888"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-gray-900">Endereço de Entrega</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <Input
                  id="cep"
                  label="CEP"
                  placeholder="00000-000"
                  error={errors.cep?.message}
                  {...register('cep')}
                />
                <Input
                  id="street"
                  label="Rua"
                  placeholder="Nome da rua"
                  className="sm:col-span-2"
                  error={errors.street?.message}
                  {...register('street')}
                />
                <Input
                  id="number"
                  label="Número"
                  placeholder="123"
                  error={errors.number?.message}
                  {...register('number')}
                />
                <Input
                  id="complement"
                  label="Complemento"
                  placeholder="Apto, Bloco..."
                  {...register('complement')}
                />
                <Input
                  id="neighborhood"
                  label="Bairro"
                  placeholder="Seu bairro"
                  error={errors.neighborhood?.message}
                  {...register('neighborhood')}
                />
                <Input
                  id="city"
                  label="Cidade"
                  placeholder="Sua cidade"
                  error={errors.city?.message}
                  {...register('city')}
                />
                <Input
                  id="state"
                  label="Estado"
                  placeholder="SP"
                  error={errors.state?.message}
                  {...register('state')}
                />
              </div>
            </motion.div>

            {/* Payment */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-gray-900">Forma de Pagamento</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { value: 'pix' as PaymentMethod, icon: Banknote, label: 'PIX' },
                  { value: 'card' as PaymentMethod, icon: CreditCard, label: 'Cartão de Crédito' },
                  { value: 'boleto' as PaymentMethod, icon: Barcode, label: 'Boleto Bancário' },
                ].map((method) => (
                  <button
                    key={method.value}
                    type="button"
                    onClick={() => setPaymentMethod(method.value)}
                    className={cn(
                      'flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer',
                      paymentMethod === method.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    )}
                  >
                    <method.icon
                      className={cn(
                        'w-5 h-5',
                        paymentMethod === method.value ? 'text-primary-600' : 'text-gray-400'
                      )}
                    />
                    <span
                      className={cn(
                        'text-sm font-medium',
                        paymentMethod === method.value ? 'text-primary-700' : 'text-gray-600'
                      )}
                    >
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400">
                {paymentMethod === 'pix' && 'Pagamento instantâneo com código PIX. Aprovação na hora.'}
                {paymentMethod === 'card' && 'Parcelamos em até 12x sem juros. Aceitamos Visa, Mastercard, Elo e Amex.'}
                {paymentMethod === 'boleto' && 'Boleto com vencimento em 3 dias úteis. Aprovação em até 48h úteis.'}
              </p>
            </motion.div>

            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Finalizar Pedido
            </Button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24 space-y-4">
              <h2 className="text-lg font-bold text-gray-900">Resumo do Pedido</h2>

              <div className="space-y-3 max-h-64 overflow-auto">
                {items.map((item) => {
                  const itemPrice = item.product.promotionalPrice ?? item.product.price
                  return (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                        <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-gray-400">Qtd: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium text-gray-900 shrink-0">
                        R$ {(itemPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  )
                })}
              </div>

              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Frete</span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-medium">Grátis</span>
                  ) : (
                    <span className="font-medium">R$ {shipping.toFixed(2)}</span>
                  )}
                </div>
                <div className="border-t pt-2 flex justify-between text-base">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-primary-700">R$ {total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
