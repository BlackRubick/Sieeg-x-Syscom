import type { Role } from '../types'

export function roleLabel(role: Role) {
  return role === 'admin' ? 'Administrador' : 'Usuario empresa'
}