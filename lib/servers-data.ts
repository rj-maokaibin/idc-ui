import {
  Cloud,
  Database,
  HardDrive,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import type { Tone } from '@/components/dashboard/status-badge'

export type ServerStatus =
  | 'active'
  | 'provisioning'
  | 'suspended'
  | 'manual_review'
  | 'provision_failed'

export const statusLabels: Record<ServerStatus, string> = {
  active: 'Active',
  provisioning: 'Provisioning',
  suspended: 'Suspended',
  manual_review: 'Manual Review',
  provision_failed: 'Provision Failed',
}

export const statusTones: Record<ServerStatus, Tone> = {
  active: 'success',
  provisioning: 'warning',
  suspended: 'danger',
  manual_review: 'info',
  provision_failed: 'danger',
}

export interface ServerRow {
  id: string
  name: string
  ref: string
  icon: LucideIcon
  hostname: string
  ip: string
  region: string
  flag: string
  status: ServerStatus
  nextDue: string | null
  price: string
}

export const serverStats = [
  { key: 'all', label: 'All Services', value: 18, icon: Server, tone: 'info' as const },
  { key: 'active', label: 'Active', value: 11, icon: Server, tone: 'success' as const },
  { key: 'provisioning', label: 'Provisioning', value: 2, icon: Server, tone: 'warning' as const },
  { key: 'suspended', label: 'Suspended', value: 2, icon: Server, tone: 'danger' as const },
  { key: 'issues', label: 'Issues', value: 1, icon: Server, tone: 'info' as const },
]

export const servers: ServerRow[] = [
  {
    id: 'SVS-8421',
    name: 'Cloud VPS - 2 GB',
    ref: 'SVS-8421',
    icon: Cloud,
    hostname: 'vps-c1-8421',
    ip: '103.21.244.10',
    region: 'New York, US',
    flag: '🇺🇸',
    status: 'active',
    nextDue: 'May 20, 2025',
    price: '$12.00 USD',
  },
  {
    id: 'ded-58402',
    name: 'Premium Dedicated - DX1',
    ref: 'ded-58402',
    icon: Server,
    hostname: 'ded1-hostpro',
    ip: '198.51.100.23',
    region: 'Amsterdam, NL',
    flag: '🇳🇱',
    status: 'active',
    nextDue: 'May 11, 2025',
    price: '$129.00 USD',
  },
  {
    id: 'db-58367',
    name: 'Managed Database',
    ref: 'db-58367',
    icon: Database,
    hostname: 'db-prod-01',
    ip: '10.0.0.15',
    region: 'Singapore, SG',
    flag: '🇸🇬',
    status: 'active',
    nextDue: 'May 10, 2025',
    price: '$39.00 USD',
  },
  {
    id: 'SVS-9213',
    name: 'Cloud VPS - 4 GB',
    ref: 'SVS-9213',
    icon: Cloud,
    hostname: 'vps-c2-9213',
    ip: '203.0.113.45',
    region: 'Frankfurt, DE',
    flag: '🇩🇪',
    status: 'provisioning',
    nextDue: null,
    price: '$24.00 USD',
  },
  {
    id: 'ded-66122',
    name: 'Dedicated Server - DS2',
    ref: 'ded-66122',
    icon: Server,
    hostname: 'ds2-hostpro',
    ip: '203.0.113.77',
    region: 'Dallas, US',
    flag: '🇺🇸',
    status: 'suspended',
    nextDue: 'Apr 30, 2025',
    price: '$149.00 USD',
  },
  {
    id: 'SVS-5520',
    name: 'Cloud VPS - 1 GB',
    ref: 'SVS-5520',
    icon: Cloud,
    hostname: 'vps-small-5520',
    ip: '198.51.100.88',
    region: 'London, UK',
    flag: '🇬🇧',
    status: 'active',
    nextDue: 'May 18, 2025',
    price: '$7.00 USD',
  },
  {
    id: 'bkp-3310',
    name: 'Backup Storage - 250 GB',
    ref: 'bkp-3310',
    icon: HardDrive,
    hostname: 'backup-3310',
    ip: '10.10.10.10',
    region: 'Tokyo, JP',
    flag: '🇯🇵',
    status: 'active',
    nextDue: 'May 25, 2025',
    price: '$6.00 USD',
  },
  {
    id: 'ded-77221',
    name: 'Premium Dedicated - DX2',
    ref: 'ded-77221',
    icon: Server,
    hostname: 'ded2-hostpro',
    ip: '192.0.2.15',
    region: 'Chicago, US',
    flag: '🇺🇸',
    status: 'manual_review',
    nextDue: null,
    price: '$139.00 USD',
  },
  {
    id: 'SVS-7711',
    name: 'Cloud VPS - 2 GB',
    ref: 'SVS-7711',
    icon: Cloud,
    hostname: 'vps-old-7711',
    ip: '203.0.113.21',
    region: 'Sydney, AU',
    flag: '🇦🇺',
    status: 'provision_failed',
    nextDue: null,
    price: '$12.00 USD',
  },
  {
    id: 'ssl-44321',
    name: 'SSL Certificate - Standard',
    ref: 'ssl-44321',
    icon: ShieldCheck,
    hostname: 'hostpro.com',
    ip: '—',
    region: 'Global',
    flag: '🌐',
    status: 'active',
    nextDue: 'Jun 02, 2025',
    price: '$0.00 USD',
  },
]

export const serviceHealth = [
  { label: 'Network', status: 'Operational' },
  { label: 'Compute Nodes', status: 'Operational' },
  { label: 'Storage', status: 'Operational' },
  { label: 'Databases', status: 'Operational' },
  { label: 'Backup', status: 'Operational' },
]
