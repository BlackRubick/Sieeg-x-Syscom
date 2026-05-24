import type { brands, categories, products } from '../data/catalog'
import type { CartItem, Order, Session, User } from '../types'

export interface AppState {
  session: Session | null
  users: User[]
  cart: CartItem[]
  orders: Order[]
}

export type AppStoreValue = AppState & {
  categories: typeof categories
  brands: typeof brands
  products: typeof products
  login: (email: string, password: string) => { success: boolean; message?: string }
  logout: () => void
  createCompanyUser: (input: { name: string; email: string; password: string; companyName: string }) => { success: boolean; message?: string }
  updateCompanyUser: (id: string, input: { name?: string; email?: string; password?: string; companyName?: string; active?: boolean }) => { success: boolean; message?: string }
  deleteCompanyUser: (id: string) => { success: boolean; message?: string }
  addToCart: (productId: string, quantity?: number) => void
  updateCartItem: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  placeOrder: () => { success: boolean; message?: string }
}