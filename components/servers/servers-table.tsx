'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react'
import { StatusBadge } from '@/components/dashboard/status-badge'
import {
  servers,
  statusLabels,
  statusTones,
  type ServerRow,
} from '@/lib/servers-data'
import { cn } from '@/lib/utils'

function ServiceIcon({ row }: { row: ServerRow }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
      <row.icon className="size-[18px]" strokeWidth={1.75} />
    </span>
  )
}

export function ServersTable() {
  const [selected, setSelected] = useState<string[]>(['SVS-9213'])

  const allSelected = selected.length === servers.length
  const toggleAll = () =>
    setSelected(allSelected ? [] : servers.map((s) => s.id))
  const toggleOne = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs font-medium uppercase tracking-wide text-gray-400">
              <th className="w-10 py-3 pl-4">
                <input
                  type="checkbox"
                  aria-label="Select all servers"
                  checked={allSelected}
                  onChange={toggleAll}
                  className="size-4 cursor-pointer rounded border-gray-300 text-primary accent-[var(--primary)]"
                />
              </th>
              <th className="px-3 py-3 font-medium">Service</th>
              <th className="px-3 py-3 font-medium">Hostname</th>
              <th className="px-3 py-3 font-medium">Main IP</th>
              <th className="px-3 py-3 font-medium">Region</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Next Due Date</th>
              <th className="px-3 py-3 font-medium">Price</th>
              <th className="px-3 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {servers.map((row) => {
              const isSelected = selected.includes(row.id)
              return (
                <tr
                  key={row.id}
                  className={cn(
                    'transition-colors',
                    isSelected ? 'bg-blue-50/60' : 'hover:bg-gray-50',
                  )}
                >
                  <td className="py-3 pl-4">
                    <input
                      type="checkbox"
                      aria-label={`Select ${row.name}`}
                      checked={isSelected}
                      onChange={() => toggleOne(row.id)}
                      className="size-4 cursor-pointer rounded border-gray-300 text-primary accent-[var(--primary)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <ServiceIcon row={row} />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-gray-900">{row.name}</p>
                        <p className="truncate text-xs text-gray-400">{row.ref}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-gray-600">{row.hostname}</td>
                  <td className="px-3 py-3 text-gray-600">{row.ip}</td>
                  <td className="px-3 py-3">
                    <span className="flex items-center gap-2 text-gray-600">
                      <span aria-hidden="true">{row.flag}</span>
                      {row.region}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTones[row.status]}>
                      {statusLabels[row.status]}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3 text-gray-600">{row.nextDue ?? '—'}</td>
                  <td className="px-3 py-3 font-medium text-gray-900">{row.price}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <a
                        href="#"
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        View Details
                      </a>
                      <button
                        type="button"
                        aria-label={`Actions for ${row.name}`}
                        className="flex size-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                      >
                        <MoreVertical className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 px-4 py-3 sm:flex-row">
        <p className="text-sm text-gray-500">Showing 1 to 10 of 18 services</p>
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
            className="flex size-8 items-center justify-center rounded-lg border border-gray-200 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            2
          </button>
          <button
            type="button"
            aria-label="Next page"
            className="flex size-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50"
          >
            <ChevronRight className="size-4" />
          </button>
          <div className="relative ml-2">
            <select
              aria-label="Rows per page"
              className="h-8 appearance-none rounded-lg border border-gray-200 bg-card pl-3 pr-8 text-sm font-medium text-gray-600 focus:outline-none"
            >
              <option>10 / page</option>
              <option>20 / page</option>
              <option>50 / page</option>
            </select>
            <ChevronRight className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 rotate-90 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  )
}
