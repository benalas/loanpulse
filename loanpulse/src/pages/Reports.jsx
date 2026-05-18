export default function ReportsPage() {
  const stats = [
    { label: 'Total Leads',       value: '142',  sub: 'This month' },
    { label: 'Contact Rate',      value: '61%',  sub: '↑ 8% vs last month', green: true },
    { label: 'Applications',      value: '19',   sub: '13% conversion' },
    { label: 'Cost / Funded Loan',value: '$184', sub: 'Excellent ROI', green: true },
  ]

  const outcomes = [
    { label: 'Interested / Applied', count: 19, total: 142, color: 'bg-green-400' },
    { label: 'Left voicemail',        count: 38, total: 142, color: 'bg-blue-400' },
    { label: 'No answer',             count: 49, total: 142, color: 'bg-amber-400' },
    { label: 'Not interested',        count: 25, total: 142, color: 'bg-red-400' },
    { label: 'Never reached',         count: 11, total: 142, color: 'bg-gray-300' },
  ]

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Performance</h1>
        <p className="text-sm text-gray-500 mt-0.5">May 2026 · Nassau County, NY</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-semibold ${s.green ? 'text-green-600' : 'text-gray-900'}`}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">

        {/* Outcomes chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-5">Lead Outcomes</h2>
          <div className="space-y-4">
            {outcomes.map(o => (
              <div key={o.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600">{o.label}</span>
                  <span className="font-medium text-gray-900">{o.count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${o.color}`}
                    style={{ width: `${Math.round((o.count / o.total) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spanish advantage */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-1">Bilingual Advantage</h2>
          <p className="text-xs text-gray-400 mb-5">Spanish-speaking contact rate vs English</p>

          <div className="mb-5">
            <p className="text-3xl font-semibold text-gray-900">41%</p>
            <p className="text-sm text-gray-500 mt-0.5">of your leads prefer Spanish</p>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Spanish leads', pct: 74, color: 'bg-emerald-400' },
              { label: 'English leads', pct: 52, color: 'bg-blue-400' },
            ].map(r => (
              <div key={r.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600">{r.label}</span>
                  <span className="font-semibold text-gray-900">{r.pct}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${r.color}`} style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">
            <p className="text-sm text-emerald-700 font-medium">+22% contact rate</p>
            <p className="text-xs text-emerald-600 mt-0.5">Your bilingual edge is a real competitive advantage — lean into it.</p>
          </div>

          {/* Simple ROI */}
          <div className="mt-5 pt-5 border-t border-gray-100">
            <h3 className="text-xs font-medium text-gray-500 mb-3">ROI estimate</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Lead spend / mo', value: '$850' },
                { label: 'Funded loans',    value: '4–5' },
                { label: 'Avg commission',  value: '$2,800' },
                { label: 'Est. net profit', value: '~$12k' },
              ].map(r => (
                <div key={r.label} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400">{r.label}</p>
                  <p className="text-base font-semibold text-gray-900 mt-0.5">{r.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
