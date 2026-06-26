import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { Category } from '@/types'

interface CategoryCardProps {
  category: Category
  index?: number
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  racao: { bg: 'from-primary-400 to-primary-600', text: 'text-white' },
  brinquedos: { bg: 'from-warm-400 to-orange-500', text: 'text-white' },
  higiene: { bg: 'from-blue-400 to-blue-600', text: 'text-white' },
  acessorios: { bg: 'from-purple-400 to-purple-600', text: 'text-white' },
  medicamentos: { bg: 'from-red-400 to-red-600', text: 'text-white' },
  camas: { bg: 'from-teal-400 to-teal-600', text: 'text-white' },
  coleiras: { bg: 'from-amber-400 to-amber-600', text: 'text-white' },
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const colors = categoryColors[category.slug] || categoryColors.racao

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        to={`/produtos?categoria=${category.slug}`}
        className={`block relative h-40 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br ${colors.bg} group cursor-pointer`}
      >
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
        <div className="relative z-10 h-full flex flex-col justify-end p-5">
          <h3 className={`font-bold text-lg ${colors.text} mb-1`}>
            {category.name}
          </h3>
          <span className={`flex items-center gap-1 text-sm ${colors.text} opacity-80 group-hover:opacity-100 transition-opacity`}>
            Ver produtos <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
