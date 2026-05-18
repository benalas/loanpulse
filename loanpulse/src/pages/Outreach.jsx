import { useState } from 'react'
import { Phone, Mail, MessageSquare } from 'lucide-react'
import { LEADS, STATUS_CONFIG } from '../data'

export default function OutreachPage() {
  const [leadId, setLeadId] = useState(LEADS[0].id)
  const [outcome, setOutcome] = useState('voicemail')
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)

  const followups = [
    { name: 'David Kim',       time: '10:00 AM', note: '2nd follow-up — was interested', icon: Phone,          iconBg: 'text-green-500' },
    { name: 'Ana Torres',      time: '2:00 PM',  note: 'Send rate quote via email',       icon: Mail,           iconBg: 'text-blue-500'  },
    { name: 'Robert Thompson', time: '4:30 PM',  note: '3rd attempt — try text first',    icon: MessageSquare,  iconBg: 'text-amber-500' },
  ]

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
    setNotes('')
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Outreach</h1>
        <p className="text-sm text-gray-500 mt-0.5">Log calls, track follow-ups, and stay on top of your pipeline</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">

        {/* Log a call */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-5">Log a Call</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Prospect</label>
              <select
                value={leadId}
                onChange={e => setLeadId(Number(e.target.value))}
                className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
              >
                {LEADS.map(l => (
                  <option key={l.id} value={l.id}>{l.name} — {l.city}, {l.state}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Outcome</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ['voicemail',   'Left Voicemail'],
                  ['interested',  'Spoke — Interested'],
                  ['contacted',   'Spoke — Neutral'],
                  ['no_answer',   'No Answer'],
                  ['lost',        'Not Interested'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setOutcome(key)}
                    className={`text-sm py-2 px-3 rounded-xl border transition-colors text-left ${
                      outcome === key
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Notes</label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
                rows={3}
                placeholder="Call notes, language spoken, next steps..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Follow-up reminder</label>
              <input
                type="datetime-local"
                className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
              />
            </div>

            <button
              onClick={handleSave}
              className={`w-full py-2.5 rounded-xl text-sm font-medium transition-colors ${
                saved
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-900 hover:bg-gray-800 text-white'
              }`}
            >
              {saved ? '✓ Saved' : 'Save Call Log'}
            </button>
          </div>
        </div>

        {/* Today's follow-ups */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-5">Today's Follow-ups</h2>
          <div className="space-y-3">
            {followups.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                  <div className={`mt-0.5 flex-shrink-0 ${f.iconBg}`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{f.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{f.time} — {f.note}</p>
                  </div>
                  <button className="flex-shrink-0 p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-500">
                    <Icon size={13} />
                  </button>
                </div>
              )
            })}
          </div>

          {/* Pipeline summary */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <h3 className="text-xs font-medium text-gray-500 mb-3">Pipeline status</h3>
            <div className="space-y-2">
              {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
                const count = LEADS.filter(l => l.status === key).length
                if (!count) return null
                return (
                  <div key={key} className="flex items-center justify-between">
                    <span className={`badge ${cfg.color}`}>{cfg.label}</span>
                    <span className="text-sm font-medium text-gray-700">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
