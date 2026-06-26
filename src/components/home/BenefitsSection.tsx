import { motion } from 'framer-motion'
import { Truck, ShieldCheck, RefreshCw, Zap, Headphones, Award } from 'lucide-react'
import { benefits } from '@/data/products'

const iconMap: Record<string, React.ReactNode> = {
  Truck: <Truck className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  RefreshCw: <RefreshCw className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Headphones: <Headphones className="w-6 h-6" />,
  Award: <Award className="w-6 h-6" />,
}

export function BenefitsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Por que escolher a Vira-Lata?
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Trabalhamos para oferecer a melhor experiência de compra para você e seu pet.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex items-start gap-4 p-6 rounded-2xl bg-gray-50 hover:bg-primary-50/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                {iconMap[benefit.icon]}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                <p className="text-sm text-gray-500">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
