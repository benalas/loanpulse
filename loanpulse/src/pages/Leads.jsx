import { useState } from 'react'
import { Phone, Mail, FileText, AlertCircle, Globe, RefreshCw, Upload } from 'lucide-react'
import { LEADS, STATUS_CONFIG, SCORE_CONFIG, URGENCY } from '../data'
import { useNavigate } from 'react-router-dom'

const FILTERS = [
  { key: 'all',      label: 'All Leads' },
  { key: 'new',      label: '🔥 New' },
  { key: 'followup', label: 'Follow-up' },
  { key: 'spanish',  label: '🇪🇸 Spanish' },
]

export default function LeadsPage() {
  const [filter, setFilter] = useState('all')
  const [leads, setLeads] = useState(LEADS)
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

  const filtered = leads.filter(l => {
    if (filter === 'new')      return l.status === 'new'
    if (filter === 'followup') return ['voicemail','no_answer'].includes(l.status)
    if (filter === 'spanish')  return l.spanish
    return true
  })

  const newCount      = leads.filter(l => l.status === 'new').length
  const contactedCount = leads.filter(l => ['interested','contacted'].includes(l.status)).length
  const interestedCount = leads.filter(l => l.status === 'interested').length

  function updateStatus(id, status) {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l))
    setSelected(null)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Live Leads</h1>
          <p className="text-sm text-gray-500 mt-0.5">Act fast — leads go cold within hours</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/import')} className="btn-secondary">
            <Upload size={15} /> Import CSV
          </button>
          <button className="btn-primary">
            <RefreshCw size={15} /> Sync Feed
          </button>
        </div>
      </div>

      {/* Alert banner */}
      {newCount > 0 && (
        <div className="mb-6 bg-red-50 border border-red-100 rounded-2xl px-5 py-4 flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 pulse-dot flex-shrink-0" />
          <p className="text-sm text-red-700 flex-1">
            <span className="font-semibold">{newCount} new {newCount === 1 ? 'lead' : 'leads'}</span> arrived in the last 2 hours — call within 5 minutes for best results.
          </p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Leads Today',    value: leads.length,     sub: 'total received' },
          { label: 'New',            value: newCount,          sub: 'need immediate call', highlight: true },
          { label: 'Contacted',      value: contactedCount,    sub: `${Math.round(contactedCount/leads.length*100)}% contact rate` },
          { label: 'Interested',     value: interestedCount,   sub: 'in pipeline' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.highlight && newCount > 0 ? 'border-red-100 bg-red-50' : ''}`}>
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-semibold ${s.highlight && newCount > 0 ? 'text-red-600' : 'text-gray-900'}`}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Leads table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* Filters */}
        <div className="flex items-center gap-1 p-3 border-b border-gray-100 overflow-x-auto">
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                filter === f.key
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-400 pr-2 flex-shrink-0">{filtered.length} leads</span>
        </div>

        {/* Desktop table headers */}
        <div className="hidden md:grid grid-cols-[2fr_1.1fr_0.9fr_0.9fr_1fr_1.3fr] gap-4 px-5 py-3 border-b border-gray-50 bg-gray-50/60">
          {['Prospect', 'Credit Score', 'Loan', 'Pulled', 'Status', 'Actions'].map(h => (
            <span key={h} className="text-xs font-medium text-gray-400 uppercase tracking-wide">{h}</span>
          ))}
        </div>

        {/* Lead rows */}
        {filtered.length === 0 && (
          <div className="py-16 text-center text-sm text-gray-400">No leads match this filter.</div>
        )}

        {filtered.map(lead => {
          const urgency = URGENCY(lead.pulledMs)
          const status  = STATUS_CONFIG[lead.status]
          const score   = SCORE_CONFIG[lead.scoreTier]
          const isOpen  = selected === lead.id

          return (
            <div key={lead.id} className="border-b border-gray-50 last:border-0">
              {/* Main row */}
              <div
                className="grid md:grid-cols-[2fr_1.1fr_0.9fr_0.9fr_1fr_1.3fr] gap-4 px-5 py-4 hover:bg-gray-50/70 transition-colors cursor-pointer items-center"
                onClick={() => setSelected(isOpen ? null : lead.id)}
              >
                {/* Name */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${urgency.color}`} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-gray-900">{lead.name}</span>
                      {lead.spanish && (
                        <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-100">
                          <Globe size={10} /> ES
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">{lead.city}, {lead.state} {lead.zip} · {lead.phone}</div>
                  </div>
                </div>

                {/* Score */}
                <div className="hidden md:block">
                  <span className={`badge ${score}`}>{lead.scoreRange}</span>
                </div>

                {/* Loan type */}
                <div className="hidden md:block text-sm text-gray-600">{lead.loanType}</div>

                {/* Pulled */}
                <div className="hidden md:flex items-center gap-1.5">
                  <span className={`text-xs font-medium ${urgency.textColor}`}>{lead.pulledAgo}</span>
                </div>

                {/* Status */}
                <div className="hidden md:block">
                  <span className={`badge ${status.color}`}>{status.label}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
                  <a
                    href={`tel:${lead.phone}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-medium rounded-lg transition-colors"
                  >
                    <Phone size={12} /> Call
                  </a>
                  <button className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Mail size={14} />
                  </button>
                  <button
                    onClick={() => setSelected(isOpen ? null : lead.id)}
                    className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <FileText size={14} />
                  </button>
                </div>
              </div>

              {/* Expanded detail panel */}
              {isOpen && (
                <div className="px-5 pb-5 bg-gray-50/60 border-t border-gray-100">
                  <div className="pt-4 grid sm:grid-cols-2 gap-4">
                    {/* Notes */}
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">Notes</p>
                      <textarea
                        className="w-full text-sm text-gray-700 bg-white border border-gray-200 rounded-xl px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
                        rows={3}
                        defaultValue={lead.notes}
                        placeholder="Add call notes..."
                      />
                    </div>
                    {/* Update status */}
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">Update Status</p>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                          <button
                            key={key}
                            onClick={() => updateStatus(lead.id, key)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              lead.status === key
                                ? 'bg-gray-900 text-white border-gray-900'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                            }`}
                          >
                            {cfg.label}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
                        <AlertCircle size={11} />
                        Call within 5 min for 100× better conversion odds
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
