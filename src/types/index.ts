export interface Product {
  id: string
  name: string
  slug: string
  images: string[]
  description: string
  price: number
  promotionalPrice: number | null
  category: CategorySlug
  categoryName: string
  brand: string
  rating: number
  reviews: number
  animal: AnimalSlug
  isBestSeller: boolean
  isPromotion: boolean
  badge?: string
}

export type CategorySlug = "racao" | "brinquedos" | "higiene" | "acessorios" | "medicamentos" | "camas" | "coleiras"
export type AnimalSlug = "cao" | "gato" | "outros"

export interface Category {
  slug: CategorySlug
  name: string
  image: string
  animal: AnimalSlug
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CustomerInfo {
  name: string
  email: string
  phone: string
}

export interface AddressInfo {
  cep: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
}

export type PaymentMethod = "card" | "pix" | "boleto"

export interface Order {
  id: string
  items: CartItem[]
  customer: CustomerInfo
  address: AddressInfo
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  total: number
  status: "pending" | "confirmed" | "shipped" | "delivered"
  createdAt: Date
}

export interface Review {
  id: string
  name: string
  rating: number
  text: string
  date: string
  avatar: string
}
