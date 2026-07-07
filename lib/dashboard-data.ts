import {
  Cloud,
  Database,
  Globe,
  Server,
  type LucideIcon,
} from 'lucide-react'

export type ServiceStatus = 'active' | 'provisioning' | 'suspended'

export interface ServiceItem {
  id: string
  name: string
  hostname: string
  icon: LucideIcon
  iconTone: 'blue' | 'slate' | 'sky' | 'indigo'
  status: ServiceStatus
  price: string
}

export interface RenewalItem {
  id: string
  name: string
  hostname: string
  icon: LucideIcon
  iconTone: 'blue' | 'slate' | 'sky' | 'indigo'
  date: string
  relative: string
  price: string
}

export type TicketStatus = 'in_progress' | 'answered' | 'closed'

export interface TicketItem {
  id: string
  subject: string
  updated: string
  status: TicketStatus
}

export interface AnnouncementItem {
  id: string
  title: string
  body: string
  date: string
}

export const stats = {
  activeServices: 12,
  unpaidInvoices: 2,
  unpaidTotal: '$68.40',
  balance: '$245.60',
  openTickets: 3,
}

export const services: ServiceItem[] = [
  {
    id: 'svc-1',
    name: 'Cloud VPS – 2 GB',
    hostname: 'vps-2gb-nyc01.hostpro.com',
    icon: Cloud,
    iconTone: 'sky',
    status: 'active',
    price: '$12.00/mo',
  },
  {
    id: 'svc-2',
    name: 'Premium Dedicated – DX1',
    hostname: 'dx1-01.hostpro.com',
    icon: Server,
    iconTone: 'slate',
    status: 'active',
    price: '$129.00/mo',
  },
  {
    id: 'svc-3',
    name: 'Managed Database',
    hostname: 'db-prod-01.hostpro.com',
    icon: Database,
    iconTone: 'blue',
    status: 'active',
    price: '$39.00/mo',
  },
  {
    id: 'svc-4',
    name: 'Domain – example.com',
    hostname: 'example.com',
    icon: Globe,
    iconTone: 'indigo',
    status: 'active',
    price: '$10.00/yr',
  },
]

export const renewals: RenewalItem[] = [
  {
    id: 'rnw-1',
    name: 'Cloud VPS – 2 GB',
    hostname: 'vps-2gb-nyc01.hostpro.com',
    icon: Cloud,
    iconTone: 'sky',
    date: 'May 20, 2025',
    relative: 'in 8 days',
    price: '$12.00/mo',
  },
  {
    id: 'rnw-2',
    name: 'Premium Dedicated – DX1',
    hostname: 'dx1-01.hostpro.com',
    icon: Server,
    iconTone: 'slate',
    date: 'May 25, 2025',
    relative: 'in 13 days',
    price: '$129.00/mo',
  },
  {
    id: 'rnw-3',
    name: 'Managed Database',
    hostname: 'db-prod-01.hostpro.com',
    icon: Database,
    iconTone: 'blue',
    date: 'Jun 02, 2025',
    relative: 'in 21 days',
    price: '$39.00/mo',
  },
  {
    id: 'rnw-4',
    name: 'Domain – example.com',
    hostname: 'example.com',
    icon: Globe,
    iconTone: 'indigo',
    date: 'Jun 12, 2025',
    relative: 'in 31 days',
    price: '$10.00/yr',
  },
]

export const tickets: TicketItem[] = [
  {
    id: '#TK-58421',
    subject: 'Unable to access VPS via SSH',
    updated: 'May 12, 2025 09:41 AM',
    status: 'in_progress',
  },
  {
    id: '#TK-58402',
    subject: 'Database connection timeout',
    updated: 'May 11, 2025 04:22 PM',
    status: 'answered',
  },
  {
    id: '#TK-58367',
    subject: 'Billing question about invoice',
    updated: 'May 10, 2025 11:08 AM',
    status: 'answered',
  },
  {
    id: '#TK-58301',
    subject: 'Request additional IP address',
    updated: 'May 08, 2025 02:33 PM',
    status: 'closed',
  },
]

export const announcements: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Scheduled Network Maintenance – May 18, 2025',
    body: 'We will be performing scheduled network maintenance on May 18, 2025, from 01:00 – 03:00 UTC.',
    date: 'May 12, 2025',
  },
  {
    id: 'ann-2',
    title: 'New Datacenter Region: Singapore (SGP1) Now Live',
    body: 'Deploy your services in our new Singapore region for lower latency and better performance in Asia.',
    date: 'May 06, 2025',
  },
  {
    id: 'ann-3',
    title: 'Feature Update: One-Click OS Reinstall',
    body: 'You can now reinstall your server OS with a single click from the control panel. Available for VPS and Dedicated Servers.',
    date: 'Apr 28, 2025',
  },
]
