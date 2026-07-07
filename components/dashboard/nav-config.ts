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
  href: string
  badge?: string
}

export const primaryNav: NavItem[] = [
  { label: 'Dashboard', icon: LayoutGrid, href: '/' },
  { label: 'Servers', icon: Server, href: '/servers' },
  { label: 'Billing', icon: CreditCard, href: '/billing' },
  { label: 'Balance', icon: Wallet, href: '/balance' },
  { label: 'Tickets', icon: MessageSquare, href: '/tickets' },
  { label: 'Notifications', icon: Bell, href: '/notifications', badge: '5' },
  { label: 'Account', icon: User, href: '/account' },
]

export const secondaryNav: NavItem[] = [
  { label: 'Support', icon: Headphones, href: '/support' },
  { label: 'Knowledge Base', icon: BookOpen, href: '/knowledge-base' },
  { label: 'Network Status', icon: Radio, href: '/network-status' },
]

export const mobileTabs: NavItem[] = [
  { label: 'Dashboard', icon: LayoutGrid, href: '/' },
  { label: 'Servers', icon: Server, href: '/servers' },
  { label: 'Billing', icon: CreditCard, href: '/billing' },
  { label: 'Tickets', icon: MessageSquare, href: '/tickets' },
  { label: 'Account', icon: User, href: '/account' },
]
