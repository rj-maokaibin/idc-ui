import {
  FileText,
  FileWarning,
  Receipt,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import type { Tone } from '@/components/dashboard/status-badge'

export interface BillingStat {
  key: string
  label: string
  value: string
  icon: LucideIcon
  iconClass: string
  sub: string
  trend?: { value: string; direction: 'up' | 'down' }
}

export const billingStats: BillingStat[] = [
  {
    key: 'total-billed',
    label: 'Total Billed',
    value: '$1,482.60',
    icon: FileText,
    iconClass: 'border-primary/15 bg-primary/10 text-primary',
    sub: 'All time',
    trend: { value: '18.4%', direction: 'up' },
  },
  {
    key: 'unpaid',
    label: 'Unpaid Invoices',
    value: '$68.40',
    icon: FileWarning,
    iconClass: 'border-amber-100 bg-amber-50 text-amber-600',
    sub: '2 invoices',
    trend: { value: '6.2%', direction: 'down' },
  },
  {
    key: 'paid-month',
    label: 'Paid This Month',
    value: '$219.00',
    icon: Receipt,
    iconClass: 'border-emerald-100 bg-emerald-50 text-emerald-600',
    sub: 'May 2025',
    trend: { value: '12.7%', direction: 'up' },
  },
  {
    key: 'credit',
    label: 'Available Credit',
    value: '$245.60',
    icon: Wallet,
    iconClass: 'border-primary/15 bg-primary/10 text-primary',
    sub: 'Account balance',
  },
]

export interface SpendingPoint {
  month: string
  value: number
}

export const spendingTrend: SpendingPoint[] = [
  { month: 'Dec 2024', value: 120.0 },
  { month: 'Jan 2025', value: 148.5 },
  { month: 'Feb 2025', value: 182.3 },
  { month: 'Mar 2025', value: 251.4 },
  { month: 'Apr 2025', value: 260.8 },
  { month: 'May 2025', value: 219.0 },
]

export interface BillingOverviewRow {
  label: string
  value: string
  tone: 'default' | 'success' | 'danger' | 'warning' | 'primary'
}

export const billingOverview: BillingOverviewRow[] = [
  { label: 'Total Billed', value: '$1,482.60', tone: 'default' },
  { label: 'Total Paid', value: '$1,389.80', tone: 'success' },
  { label: 'Total Refunded', value: '$35.00', tone: 'danger' },
  { label: 'Total Outstanding', value: '$68.40', tone: 'warning' },
  { label: 'Available Credit', value: '$245.60', tone: 'default' },
]

export type InvoiceStatus = 'unpaid' | 'paid' | 'refunded' | 'cancelled'

export const invoiceStatusLabels: Record<InvoiceStatus, string> = {
  unpaid: 'Unpaid',
  paid: 'Paid',
  refunded: 'Refunded',
  cancelled: 'Cancelled',
}

export const invoiceStatusTones: Record<InvoiceStatus, Tone> = {
  unpaid: 'warning',
  paid: 'success',
  refunded: 'info',
  cancelled: 'neutral',
}

export interface Invoice {
  id: string
  service: string
  amount: string
  dueDate: string
  status: InvoiceStatus
  issuedOn: string
}

export const invoices: Invoice[] = [
  {
    id: 'INV-2025-000245',
    service: 'Cloud VPS - 2 GB',
    amount: '$12.00 USD',
    dueDate: 'May 20, 2025',
    status: 'unpaid',
    issuedOn: 'May 6, 2025',
  },
  {
    id: 'INV-2025-000223',
    service: 'Premium Dedicated - DX1',
    amount: '$129.00 USD',
    dueDate: 'May 11, 2025',
    status: 'paid',
    issuedOn: 'Apr 27, 2025',
  },
  {
    id: 'INV-2025-000210',
    service: 'Managed Database',
    amount: '$39.00 USD',
    dueDate: 'May 10, 2025',
    status: 'paid',
    issuedOn: 'Apr 26, 2025',
  },
  {
    id: 'INV-2025-000189',
    service: 'Cloud VPS - 2 GB',
    amount: '$12.00 USD',
    dueDate: 'Apr 20, 2025',
    status: 'paid',
    issuedOn: 'Apr 6, 2025',
  },
  {
    id: 'INV-2025-000166',
    service: 'Domain - example.com',
    amount: '$10.00 USD',
    dueDate: 'Apr 28, 2025',
    status: 'paid',
    issuedOn: 'Apr 4, 2025',
  },
  {
    id: 'INV-2025-000142',
    service: 'Premium Dedicated - DX1',
    amount: '$129.00 USD',
    dueDate: 'Apr 11, 2025',
    status: 'refunded',
    issuedOn: 'Mar 27, 2025',
  },
  {
    id: 'INV-2025-000118',
    service: 'Cloud VPS - 2 GB',
    amount: '$12.00 USD',
    dueDate: 'Mar 20, 2025',
    status: 'cancelled',
    issuedOn: 'Mar 6, 2025',
  },
]

export type PaymentBrand = 'visa' | 'mastercard' | 'paypal'

export interface PaymentRecord {
  date: string
  brand: PaymentBrand
  last4: string
  amount: string
}

export const paymentRecords: PaymentRecord[] = [
  { date: 'May 6, 2025', brand: 'visa', last4: '4242', amount: '$12.00' },
  { date: 'Apr 27, 2025', brand: 'mastercard', last4: '5555', amount: '$129.00' },
  { date: 'Apr 26, 2025', brand: 'paypal', last4: '', amount: '$39.00' },
  { date: 'Apr 6, 2025', brand: 'visa', last4: '4242', amount: '$12.00' },
  { date: 'Apr 4, 2025', brand: 'mastercard', last4: '5555', amount: '$10.00' },
]

export interface CreditRow {
  description: string
  amount: string
  createdOn: string
  expiresOn: string
}

export const credits: CreditRow[] = [
  { description: 'Referral Credit', amount: '$20.00', createdOn: 'May 1, 2025', expiresOn: 'Nov 1, 2025' },
  { description: 'Loyalty Credit', amount: '$15.00', createdOn: 'Apr 1, 2025', expiresOn: 'Oct 1, 2025' },
  { description: 'Promo Code: SAVE10', amount: '$10.00', createdOn: 'Mar 15, 2025', expiresOn: 'Sep 15, 2025' },
  { description: 'Service Adjustment', amount: '$5.60', createdOn: 'Mar 10, 2025', expiresOn: '—' },
  { description: 'Referral Credit', amount: '$15.00', createdOn: 'Feb 1, 2025', expiresOn: 'Aug 1, 2025' },
]

export const totalAvailableCredit = '$245.60'

export interface RefundRow {
  invoice: string
  amount: string
  requestedOn: string
  status: string
}

export const refunds: RefundRow[] = [
  { invoice: 'INV-2025-000142', amount: '$129.00', requestedOn: 'Apr 12, 2025', status: 'Completed' },
  { invoice: 'INV-2025-000087', amount: '$39.00', requestedOn: 'Feb 14, 2025', status: 'Completed' },
  { invoice: 'INV-2025-000055', amount: '$12.00', requestedOn: 'Jan 18, 2025', status: 'Completed' },
  { invoice: 'INV-2024-000231', amount: '$10.00', requestedOn: 'Dec 20, 2024', status: 'Completed' },
  { invoice: 'INV-2024-000178', amount: '$15.00', requestedOn: 'Nov 10, 2024', status: 'Completed' },
]
