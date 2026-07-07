import {
  Bell,
  BookOpen,
  CreditCard,
  Headphones,
  LayoutGrid,
  MessageSquare,
  Radio,
  Server,
  User,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  icon: LucideIcon
  active?: boolean
  badge?: string
}

export const primaryNav: NavItem[] = [
  { label: 'Dashboard', icon: LayoutGrid, active: true },
  { label: 'Servers', icon: Server },
  { label: 'Billing', icon: CreditCard },
  { label: 'Balance', icon: Wallet },
  { label: 'Tickets', icon: MessageSquare },
  { label: 'Notifications', icon: Bell },
  { label: 'Account', icon: User },
]

export const secondaryNav: NavItem[] = [
  { label: 'Support', icon: Headphones },
  { label: 'Knowledge Base', icon: BookOpen },
  { label: 'Network Status', icon: Radio },
]

export const mobileTabs: NavItem[] = [
  { label: 'Dashboard', icon: LayoutGrid, active: true },
  { label: 'Servers', icon: Server },
  { label: 'Billing', icon: CreditCard },
  { label: 'Tickets', icon: MessageSquare },
  { label: 'Account', icon: User },
]
