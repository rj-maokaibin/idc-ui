import { ChevronDown } from 'lucide-react'
import { spendingTrend } from '@/lib/billing-data'

const WIDTH = 920
const HEIGHT = 300
const PAD_L = 52
const PAD_R = 28
const PAD_T = 36
const PAD_B = 36
const Y_MAX = 400
const Y_TICKS = [400, 300, 200, 100, 0]

export function SpendingTrend() {
  const innerW = WIDTH - PAD_L - PAD_R
  const innerH = HEIGHT - PAD_T - PAD_B

  const x = (i: number) =>
    PAD_L + (innerW * i) / (spendingTrend.length - 1)
  const y = (v: number) => PAD_T + innerH * (1 - v / Y_MAX)

  const linePath = spendingTrend
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(p.value)}`)
    .join(' ')

  const areaPath =
    `${linePath} L ${x(spendingTrend.length - 1)} ${PAD_T + innerH}` +
    ` L ${x(0)} ${PAD_T + innerH} Z`

  return (
    <section className="flex flex-col rounded-xl border border-gray-200 bg-card">
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <h2 className="text-sm font-semibold text-gray-900">Spending Trend</h2>
        <div className="relative">
          <select
            aria-label="Time range"
            defaultValue="Last 6 months"
            className="h-9 appearance-none rounded-lg border border-gray-200 bg-card pl-3 pr-9 text-sm font-medium text-gray-700 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900/5"
          >
            <option>Last 6 months</option>
            <option>Last 12 months</option>
            <option>Year to date</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <div className="px-2 pb-4">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-64 w-full"
          role="img"
          aria-label="Monthly spending trend line chart"
        >
          <defs>
            <linearGradient id="spendArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* gridlines + y labels */}
          {Y_TICKS.map((t) => (
            <g key={t}>
              <line
                x1={PAD_L}
                y1={y(t)}
                x2={WIDTH - PAD_R}
                y2={y(t)}
                stroke="var(--border)"
                strokeWidth="1"
                strokeDasharray={t === 0 ? '0' : '4 4'}
              />
              <text
                x={PAD_L - 12}
                y={y(t) + 4}
                textAnchor="end"
                className="fill-gray-400 text-[13px]"
              >
                ${t}
              </text>
            </g>
          ))}

          {/* area + line */}
          <path d={areaPath} fill="url(#spendArea)" />
          <path
            d={linePath}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* points + value labels + x labels */}
          {spendingTrend.map((p, i) => (
            <g key={p.month}>
              <circle
                cx={x(i)}
                cy={y(p.value)}
                r="4.5"
                fill="var(--card)"
                stroke="var(--primary)"
                strokeWidth="2.5"
              />
              <text
                x={x(i)}
                y={y(p.value) - 14}
                textAnchor="middle"
                className="fill-gray-700 text-[13px] font-medium"
              >
                ${p.value.toFixed(2)}
              </text>
              <text
                x={x(i)}
                y={HEIGHT - 10}
                textAnchor="middle"
                className="fill-gray-400 text-[13px]"
              >
                {p.month}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}
