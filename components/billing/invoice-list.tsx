'use client'

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  MoreVertical,
  Search,
} from 'lucide-react'
import { StatusBadge } from '@/components/dashboard/status-badge'
import {
  invoices,
  invoiceStatusLabels,
  invoiceStatusTones,
} from '@/lib/billing-data'

function Select({ value, options }: { value: string; options: string[] }) {
  return (
    <div className="relative">
      <select
        aria-label={value}
        defaultValue={value}
        className="h-10 appearance-none rounded-lg border border-gray-200 bg-card pl-3 pr-9 text-sm font-medium text-gray-700 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900/5"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
    </div>
  )
}

export function InvoiceList() {
  return (
    <div className="rounded-xl border border-gray-200 bg-card">
      <div className="flex flex-col gap-4 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
        <h2 className="text-sm font-semibold text-gray-900">Invoice List</h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative sm:w-52">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search invoices..."
              aria-label="Search invoices"
              className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-300 focus:bg-card focus:outline-none focus:ring-2 focus:ring-gray-900/5"
            />
          </div>
          <Select value="Status: All" options={['Status: All', 'Unpaid', 'Paid', 'Refunded', 'Cancelled']} />
          <Select
            value="Time Range: Last 12 months"
            options={['Time Range: Last 12 months', 'Last 6 months', 'Year to date']}
          />
          <Select value="Service: All Services" options={['Service: All Services', 'Cloud VPS', 'Dedicated', 'Database']} />
          <button
            type="button"
            className="flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-card px-3.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Download className="size-4 text-gray-400" />
            Export
          </button>
        </div>
      </div>

      {/* Mobile cards */}
      <ul className="divide-y divide-gray-200 border-t border-gray-200 lg:hidden">
        {invoices.map((inv) => (
          <li key={inv.id} className="flex flex-col gap-2 px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <a href="#" className="text-sm font-medium text-primary">
                {inv.id}
              </a>
              <StatusBadge tone={invoiceStatusTones[inv.status]}>
                {invoiceStatusLabels[inv.status]}
              </StatusBadge>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-gray-600">{inv.service}</span>
              <span className="text-sm font-semibold text-gray-900">{inv.amount}</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs text-gray-400">
              <span>Due {inv.dueDate}</span>
              <span>Issued {inv.issuedOn}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[860px] border-collapse text-sm">
          <thead>
            <tr className="border-y border-gray-200 bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-400">
              <th className="px-5 py-3 font-medium">Invoice</th>
              <th className="px-3 py-3 font-medium">Service</th>
              <th className="px-3 py-3 font-medium">Amount</th>
              <th className="px-3 py-3 font-medium">Due Date</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Issued On</th>
              <th className="px-3 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {invoices.map((inv) => (
              <tr key={inv.id} className="transition-colors hover:bg-gray-50">
                <td className="px-5 py-3.5">
                  <a href="#" className="font-medium text-primary hover:underline">
                    {inv.id}
                  </a>
                </td>
                <td className="px-3 py-3.5 text-gray-600">{inv.service}</td>
                <td className="px-3 py-3.5 font-medium text-gray-900">{inv.amount}</td>
                <td className="px-3 py-3.5 text-gray-600">{inv.dueDate}</td>
                <td className="px-3 py-3.5">
                  <StatusBadge tone={invoiceStatusTones[inv.status]}>
                    {invoiceStatusLabels[inv.status]}
                  </StatusBadge>
                </td>
                <td className="px-3 py-3.5 text-gray-600">{inv.issuedOn}</td>
                <td className="px-3 py-3.5">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      aria-label={`Actions for ${inv.id}`}
                      className="flex size-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                    >
                      <MoreVertical className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-3.5">
        <p className="text-sm text-gray-500">Showing 1 to 7 of 7 invoices</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous page"
            className="flex size-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-current="page"
            className="flex size-8 items-center justify-center rounded-lg border border-primary bg-primary text-sm font-medium text-primary-foreground"
          >
            1
          </button>
          <button
            type="button"
            aria-label="Next page"
            className="flex size-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
