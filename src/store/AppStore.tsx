import { useEffect, useReducer, type ReactNode } from 'react'
import { brands, categories, products, seededUsers } from '../data/catalog'
import type { Order, Session, User } from '../types'
import { AppStoreContext } from './appStoreContext'
import type { AppState, AppStoreValue } from './appStoreTypes'

const STORAGE_KEY = 'sieeg-platform-state'

type Action =
  | { type: 'login'; session: Session }
  | { type: 'logout' }
  | { type: 'createCompanyUser'; user: User }
  | { type: 'updateCompanyUser'; id: string; updates: Partial<User> }
  | { type: 'deleteCompanyUser'; id: string }
  | { type: 'addToCart'; productId: string; quantity: number }
  | { type: 'updateCartItem'; productId: string; quantity: number }
  | { type: 'removeFromCart'; productId: string }
  | { type: 'placeOrder'; order: Order }

const initialState: AppState = { session: null, users: seededUsers, cart: [], orders: [] }

function loadState(): AppState {
  if (typeof window === 'undefined') return initialState

  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return initialState

  try {
    const parsed = JSON.parse(raw) as Partial<AppState>
    return {
      session: parsed.session ?? null,
      users: Array.isArray(parsed.users) ? parsed.users : seededUsers,
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    }
  } catch {
    return initialState
  }
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'login':
      return { ...state, session: action.session, cart: [] }
    case 'logout':
      return { ...state, session: null, cart: [] }
    case 'createCompanyUser':
      return { ...state, users: [...state.users, action.user] }
    case 'updateCompanyUser':
      return { ...state, users: state.users.map((u) => (u.id === action.id ? { ...u, ...action.updates } : u)) }
    case 'deleteCompanyUser':
      return { ...state, users: state.users.filter((u) => u.id !== action.id) }
    case 'addToCart': {
      const existingItem = state.cart.find((item) => item.productId === action.productId)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.productId === action.productId
              ? { ...item, quantity: item.quantity + action.quantity }
              : item,
          ),
        }
      }

      return { ...state, cart: [...state.cart, { productId: action.productId, quantity: action.quantity }] }
    }
    case 'updateCartItem':
      return {
        ...state,
        cart: state.cart
          .map((item) => (item.productId === action.productId ? { ...item, quantity: action.quantity } : item))
          .filter((item) => item.quantity > 0),
      }
    case 'removeFromCart':
      return { ...state, cart: state.cart.filter((item) => item.productId !== action.productId) }
    case 'placeOrder':
      return { ...state, orders: [action.order, ...state.orders], cart: [] }
    default:
      return state
  }
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => {
    const snapshot: AppState = { session: state.session, users: state.users, cart: state.cart, orders: state.orders }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
  }, [state])

  const value: AppStoreValue = {
    ...state,
    categories,
    brands,
    products,
    login(email, password) {
      const normalizedEmail = email.trim().toLowerCase()
      const matchedUser = state.users.find((user) => user.email.toLowerCase() === normalizedEmail && user.password === password)

      if (!matchedUser) {
        return { success: false, message: 'Credenciales inválidas. Revisa el correo y la contraseña.' }
      }

      const session: Session = {
        userId: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
        role: matchedUser.role,
        companyName: matchedUser.companyName,
      }

      dispatch({ type: 'login', session })
      return { success: true }
    },
    logout() {
      dispatch({ type: 'logout' })
    },
    createCompanyUser(input) {
      const exists = state.users.some((user) => user.email.toLowerCase() === input.email.trim().toLowerCase())

      if (exists) {
        return { success: false, message: 'Ya existe un usuario con ese correo.' }
      }

      const user: User = {
        id: `user-company-${Date.now()}`,
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        password: input.password,
        role: 'empresa',
        companyName: input.companyName.trim(),
      }

      dispatch({ type: 'createCompanyUser', user })
      return { success: true }
    },
    updateCompanyUser(id, input) {
      const exists = input.email
        ? state.users.some((u) => u.email.toLowerCase() === input.email!.trim().toLowerCase() && u.id !== id)
        : false

      if (exists) {
        return { success: false, message: 'Ya existe un usuario con ese correo.' }
      }

      dispatch({ type: 'updateCompanyUser', id, updates: input as Partial<User> })
      return { success: true }
    },
    deleteCompanyUser(id) {
      dispatch({ type: 'deleteCompanyUser', id })
      return { success: true }
    },
    addToCart(productId, quantity = 1) {
      dispatch({ type: 'addToCart', productId, quantity })
    },
    updateCartItem(productId, quantity) {
      dispatch({ type: 'updateCartItem', productId, quantity })
    },
    removeFromCart(productId) {
      dispatch({ type: 'removeFromCart', productId })
    },
    placeOrder() {
      if (!state.session || state.session.role !== 'empresa') {
        return { success: false, message: 'Solo un usuario empresa puede generar pedidos.' }
      }

      if (state.cart.length === 0) {
        return { success: false, message: 'El carrito está vacío.' }
      }

      const orderItems = state.cart.map((item) => {
        const product = products.find((candidate) => candidate.id === item.productId)
        if (!product) {
          throw new Error('Producto no encontrado.')
        }

        return {
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          quantity: item.quantity,
          unitPrice: product.price,
          subtotal: product.price * item.quantity,
        }
      })

      const order: Order = {
        id: `order-${Date.now()}`,
        companyUserId: state.session.userId,
        companyName: state.session.companyName,
        createdAt: new Date().toISOString(),
        status: 'Pendiente',
        items: orderItems,
        total: orderItems.reduce((total, item) => total + item.subtotal, 0),
      }

      dispatch({ type: 'placeOrder', order })
      return { success: true }
    },
  }

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>
}