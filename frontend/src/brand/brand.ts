import { BookOpen, FileText, Users, type LucideIcon } from 'lucide-react'
import type { User } from '../shared/auth/types'

type RoleProfile = {
  label: string
  summary: string
  email: string
  links: Array<{ to: string; label: string; icon: LucideIcon }>
}

const links = [
  { to: '/quotes', label: 'Cotizaciones', icon: FileText },
  { to: '/customers', label: 'Clientes', icon: Users },
  { to: '/rate-book', label: 'Tarifario', icon: BookOpen },
]

export const brand = {
  name: 'Rotula',
  headline: 'De la medida de la etiqueta al precio final',
  description:
    'Cotizador para imprentas: calcula material, merma y acabados, y emite versiones en PDF que ya no cambian.',
}

export const roles: Record<User['role'], RoleProfile> = {
  User: {
    label: 'Vendedor',
    summary: 'Arma borradores y ve precios, sin costos ni márgenes',
    email: 'user@demo.com',
    links,
  },
  Approver: {
    label: 'Aprobador',
    summary: 'Ve costos y márgenes, y emite versiones',
    email: 'approver@demo.com',
    links,
  },
  Admin: {
    label: 'Administrador',
    summary: 'Mismo acceso que el aprobador',
    email: 'admin@demo.com',
    links,
  },
}
