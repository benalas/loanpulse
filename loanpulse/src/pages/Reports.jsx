import { BarChart2 } from 'lucide-react'
import { USER } from '../data'

export default function ReportsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Performance</h1>
        <p className="text-sm text-gray-500 mt-0.5">{USER.company} · {USER.location}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Leads',        value: '0',  sub: 'This month' },
          { label: 'Contact Rate',       value: '—',  sub: 'No data yet' },
          { label: 'Applications',       value: '0',  sub: 'In pipeline' },
          { label: 'Cost / Funded Loan', value: '—',  sub: 'No data yet' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="py-24 flex flex-col items-center justify-center text-center px-6">
          <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
            <BarChart2 size={24} className="text-gray-400" />
          </div>
          <h3 className="text-base font-medium text-gray-900 mb-2">No data yet</h3>
          <p className="text-sm text-gray-500 max-w-sm">
            Performance reports will appear here once you start receiving and working leads. Import your first CSV to get started.
          </p>
        </div>
      </div>
    </div>
  )
}
