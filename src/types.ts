export type Role = 'admin' | 'empresa'

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: Role
  companyName: string
  active?: boolean
}

export interface Session {
  userId: string
  name: string
  email: string
  role: Role
  companyName: string
}

export interface Category {
  id: string
  name: string
  description: string
}

export interface Brand {
  id: string
  name: string
}

export interface Product {
  id: string
  name: string
  sku: string
  categoryId: string
  brandId: string
  price: number
  stock: number
  description: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface OrderItem {
  productId: string
  productName: string
  sku: string
  quantity: number
  unitPrice: number
  subtotal: number
}

export interface Order {
  id: string
  companyUserId: string
  companyName: string
  createdAt: string
  status: 'Pendiente' | 'Confirmado' | 'Despachado'
  items: OrderItem[]
  total: number
}