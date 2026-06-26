import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { ProductCard } from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { products, categories } from '@/data/products'
import type { CategorySlug } from '@/types'
import { cn } from '@/utils/cn'

const sortOptions = [
  { value: 'relevancia', label: 'Mais relevantes' },
  { value: 'menor-preco', label: 'Menor preço' },
  { value: 'maior-preco', label: 'Maior preço' },
  { value: 'mais-vendidos', label: 'Mais vendidos' },
  { value: 'melhor-avaliados', label: 'Melhor avaliados' },
] as const

type SortOption = typeof sortOptions[number]['value']

const priceRanges = [
  { value: '0-50', label: 'Até R$ 50' },
  { value: '50-100', label: 'R$ 50 - R$ 100' },
  { value: '100-200', label: 'R$ 100 - R$ 200' },
  { value: '200+', label: 'Acima de R$ 200' },
] as const

const ratingOptions = [
  { value: 4, label: '4 estrelas ou mais' },
  { value: 3, label: '3 estrelas ou mais' },
  { value: 2, label: '2 estrelas ou mais' },
] as const

const animalOptions = [
  { value: 'cao', label: 'Cachorro' },
  { value: 'gato', label: 'Gato' },
  { value: 'outros', label: 'Outros' },
] as const

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isFilterOpen, setFilterOpen] = useState(false)

  const selectedCategory = searchParams.get('categoria') as CategorySlug | null
  const sortBy = (searchParams.get('ordenar') as SortOption) || 'relevancia'
  const searchQuery = searchParams.get('search') || ''
  const selectedPriceRange = searchParams.get('preco') || ''
  const selectedRating = searchParams.get('avaliacao') ? Number(searchParams.get('avaliacao')) : 0
  const selectedAnimal = searchParams.get('animal') || ''

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams)
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    setSearchParams(params)
  }

  const clearFilters = () => {
    setSearchParams({})
  }

  const hasFilters = selectedCategory || selectedPriceRange || selectedRating || selectedAnimal || searchQuery

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      )
    }

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (selectedAnimal) {
      result = result.filter((p) => p.animal === selectedAnimal)
    }

    if (selectedPriceRange) {
      result = result.filter((p) => {
        const price = p.promotionalPrice ?? p.price
        switch (selectedPriceRange) {
          case '0-50': return price <= 50
          case '50-100': return price > 50 && price <= 100
          case '100-200': return price > 100 && price <= 200
          case '200+': return price > 200
          default: return true
        }
      })
    }

    if (selectedRating) {
      result = result.filter((p) => p.rating >= selectedRating)
    }

    switch (sortBy) {
      case 'menor-preco':
        result.sort((a, b) => (a.promotionalPrice ?? a.price) - (b.promotionalPrice ?? b.price))
        break
      case 'maior-preco':
        result.sort((a, b) => (b.promotionalPrice ?? b.price) - (a.promotionalPrice ?? a.price))
        break
      case 'mais-vendidos':
        result.sort((a, b) => b.reviews - a.reviews)
        break
      case 'melhor-avaliados':
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        result.sort((a, b) => (a.isBestSeller ? -1 : 1))
    }

    return result
  }, [selectedCategory, sortBy, searchQuery, selectedPriceRange, selectedRating, selectedAnimal])

  const activeFilterCount = [selectedCategory, selectedPriceRange, selectedRating, selectedAnimal].filter(Boolean).length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {selectedCategory
            ? categories.find((c) => c.slug === selectedCategory)?.name || 'Produtos'
            : searchQuery
              ? `Resultados para "${searchQuery}"`
              : 'Todos os Produtos'}
        </h1>
        <p className="text-gray-500 mt-1">{filteredProducts.length} produtos encontrados</p>
      </div>

      {/* Mobile Filter Toggle + Sort */}
      <div className="flex items-center gap-3 mb-6 lg:hidden">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setFilterOpen(!isFilterOpen)}
          className={cn(isFilterOpen && 'bg-primary-100 border-primary-300')}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filtros
          {activeFilterCount > 0 && (
            <span className="ml-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
        <select
          value={sortBy}
          onChange={(e) => updateFilter('ordenar', e.target.value)}
          className="flex-1 h-9 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside
          className={cn(
            'w-64 shrink-0 space-y-6',
            'lg:block',
            isFilterOpen ? 'block' : 'hidden'
          )}
        >
          <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-6">
            {/* Active Filters Summary */}
            {hasFilters && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-700">Filtros ativos</span>
                  <button
                    onClick={clearFilters}
                    className="text-xs text-primary-600 hover:text-primary-700 font-medium cursor-pointer"
                  >
                    Limpar todos
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCategory && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                      {categories.find((c) => c.slug === selectedCategory)?.name}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter('categoria', null)} />
                    </span>
                  )}
                  {selectedPriceRange && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                      {priceRanges.find((p) => p.value === selectedPriceRange)?.label}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter('preco', null)} />
                    </span>
                  )}
                  {selectedAnimal && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                      {animalOptions.find((a) => a.value === selectedAnimal)?.label}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter('animal', null)} />
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Category Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Categoria</h3>
              <div className="space-y-1">
                <button
                  onClick={() => updateFilter('categoria', null)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                    !selectedCategory ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                  )}
                >
                  Todas as categorias
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => updateFilter('categoria', cat.slug)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                      selectedCategory === cat.slug ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Animal Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Animal</h3>
              <div className="space-y-1">
                {animalOptions.map((animal) => (
                  <button
                    key={animal.value}
                    onClick={() => updateFilter('animal', selectedAnimal === animal.value ? null : animal.value)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                      selectedAnimal === animal.value ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                    )}
                  >
                    {animal.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Faixa de Preço</h3>
              <div className="space-y-1">
                {priceRanges.map((range) => (
                  <button
                    key={range.value}
                    onClick={() => updateFilter('preco', selectedPriceRange === range.value ? null : range.value)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                      selectedPriceRange === range.value ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                    )}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Avaliação</h3>
              <div className="space-y-1">
                {ratingOptions.map((rating) => (
                  <button
                    key={rating.value}
                    onClick={() => updateFilter('avaliacao', selectedRating === rating.value ? null : String(rating.value))}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer',
                      selectedRating === rating.value ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                    )}
                  >
                    {rating.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          {/* Desktop Sort */}
          <div className="hidden lg:flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">
              {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
            </p>
            <select
              value={sortBy}
              onChange={(e) => updateFilter('ordenar', e.target.value)}
              className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Products */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg mb-2">Nenhum produto encontrado</p>
              <p className="text-gray-400 text-sm mb-6">Tente alterar os filtros ou buscar por outro termo.</p>
              <Button variant="secondary" onClick={clearFilters}>
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
