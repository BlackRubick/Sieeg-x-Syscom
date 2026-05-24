import { createContext } from 'react'
import type { AppStoreValue } from './appStoreTypes'

export const AppStoreContext = createContext<AppStoreValue | undefined>(undefined)