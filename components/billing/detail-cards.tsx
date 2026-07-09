import { ArrowRight } from 'lucide-react'
import { StatusBadge } from '@/components/dashboard/status-badge'
import {
  credits,
  paymentRecords,
  refunds,
  totalAvailableCredit,
  type PaymentBrand,
} from '@/lib/billing-data'
import { cn } from '@/lib/utils'

function CardHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
      <a
        href="#"
        className="flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
      >
        View all
        <ArrowRight className="size-3.5" />
      </a>
    </div>
  )
}

const brandStyles: Record<PaymentBrand, string> = {
  visa: 'bg-blue-50 text-blue-700',
  mastercard: 'bg-orange-50 text-orange-700',
  paypal: 'bg-sky-50 text-sky-700',
}

const brandLabels: Record<PaymentBrand, string> = {
  visa: 'VISA',
  mastercard: 'MC',
  paypal: 'PayPal',
}

function PaymentBrandTag({ brand, last4 }: { brand: PaymentBrand; last4: string }) {
  return (
    <span className="flex items-center gap-2 text-gray-600">
      <span
        className={cn(
          'rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide',
          brandStyles[brand],
        )}
      >
        {brandLabels[brand]}
      </span>
      {last4 && <span className="text-xs text-gray-400">•••• {last4}</span>}
    </span>
  )
}

export function PaymentRecordsCard() {
  return (
    <section className="flex flex-col rounded-xl border border-gray-200 bg-card">
      <CardHeader title="Payment Records" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[380px] border-collapse text-sm">
          <thead>
            <tr className="border-y border-gray-200 text-left text-xs font-medium text-gray-400">
              <th className="px-5 py-2.5 font-medium">Date</th>
              <th className="px-3 py-2.5 font-medium">Payment Method</th>
              <th className="px-3 py-2.5 font-medium">Amount</th>
              <th className="px-3 py-2.5 pr-5 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paymentRecords.map((p, i) => (
              <tr key={i} className="transition-colors hover:bg-gray-50">
                <td className="px-5 py-3 text-gray-600">{p.date}</td>
                <td className="px-3 py-3">
                  <PaymentBrandTag brand={p.brand} last4={p.last4} />
                </td>
                <td className="px-3 py-3 font-medium text-gray-900">{p.amount}</td>
                <td className="px-3 py-3 pr-5 text-right">
                  <StatusBadge tone="success" className="justify-end">
                    Succeeded
                  </StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function CreditsCard() {
  return (
    <section className="flex flex-col rounded-xl border border-gray-200 bg-card">
      <CardHeader title="Credits / Deductions" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[380px] border-collapse text-sm">
          <thead>
            <tr className="border-y border-gray-200 text-left text-xs font-medium text-gray-400">
              <th className="px-5 py-2.5 font-medium">Description</th>
              <th className="px-3 py-2.5 font-medium">Amount</th>
              <th className="px-3 py-2.5 font-medium">Created On</th>
              <th className="px-3 py-2.5 pr-5 font-medium">Expires On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {credits.map((c, i) => (
              <tr key={i} className="transition-colors hover:bg-gray-50">
                <td className="px-5 py-3 text-gray-600">{c.description}</td>
                <td className="px-3 py-3 font-medium text-emerald-600">{c.amount}</td>
                <td className="px-3 py-3 text-gray-500">{c.createdOn}</td>
                <td className="px-3 py-3 pr-5 text-gray-500">{c.expiresOn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-gray-200 px-5 py-4">
        <span className="text-sm font-semibold text-gray-900">Total Available Credit</span>
        <span className="text-sm font-semibold text-primary">{totalAvailableCredit}</span>
      </div>
    </section>
  )
}

export function RefundStatusCard() {
  return (
    <section className="flex flex-col rounded-xl border border-gray-200 bg-card">
      <CardHeader title="Refund Status" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[380px] border-collapse text-sm">
          <thead>
            <tr className="border-y border-gray-200 text-left text-xs font-medium text-gray-400">
              <th className="px-5 py-2.5 font-medium">Invoice</th>
              <th className="px-3 py-2.5 font-medium">Amount</th>
              <th className="px-3 py-2.5 font-medium">Requested On</th>
              <th className="px-3 py-2.5 pr-5 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {refunds.map((r, i) => (
              <tr key={i} className="transition-colors hover:bg-gray-50">
                <td className="px-5 py-3">
                  <a href="#" className="font-medium text-primary hover:underline">
                    {r.invoice}
                  </a>
                </td>
                <td className="px-3 py-3 font-medium text-gray-900">{r.amount}</td>
                <td className="px-3 py-3 text-gray-500">{r.requestedOn}</td>
                <td className="px-3 py-3 pr-5 text-right">
                  <StatusBadge tone="success" className="justify-end">
                    {r.status}
                  </StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
