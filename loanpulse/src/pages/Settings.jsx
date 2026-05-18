import { useState } from 'react'
import { X, Plus } from 'lucide-react'

export default function SettingsPage() {
  const [emails, setEmails] = useState(['carlos@loans.com', 'assistant@loans.com'])
  const [newEmail, setNewEmail] = useState('')
  const [toggles, setToggles] = useState({
    instant: true,
    digest:  true,
    sms:     true,
    cold:    true,
  })
  const [minScore, setMinScore] = useState('640')
  const [loanTypes, setLoanTypes] = useState(['Purchase', 'Refinance'])

  function removeEmail(e) {
    setEmails(prev => prev.filter(x => x !== e))
  }
  function addEmail() {
    const trimmed = newEmail.trim()
    if (trimmed && !emails.includes(trimmed)) {
      setEmails(prev => [...prev, trimmed])
      setNewEmail('')
    }
  }
  function toggleLoan(type) {
    setLoanTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
  }

  const Toggle = ({ id }) => (
    <button
      onClick={() => setToggles(p => ({ ...p, [id]: !p[id] }))}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
        toggles[id] ? 'bg-brand-500' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          toggles[id] ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )

  const Section = ({ title, children }) => (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-5">
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
      </div>
      <div className="divide-y divide-gray-50">{children}</div>
    </div>
  )

  const Row = ({ label, sub, right }) => (
    <div className="flex items-center justify-between gap-4 px-6 py-4">
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      {right}
    </div>
  )

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
        <p className="text-sm text-gray-500 mt-0.5">Configure who gets alerted and how</p>
      </div>

      {/* Email addresses */}
      <Section title="Email Addresses">
        <div className="px-6 py-4">
          <p className="text-xs text-gray-400 mb-3">Alerts sent instantly to all addresses below when a new lead arrives</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {emails.map(e => (
              <div key={e} className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-lg text-sm text-gray-700">
                {e}
                <button onClick={() => removeEmail(e)} className="text-gray-400 hover:text-gray-600">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="email"
              value={newEmail}
              onChange={e => setNewEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addEmail()}
              placeholder="Add email address..."
              className="flex-1 text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
            />
            <button onClick={addEmail} className="btn-primary">
              <Plus size={14} /> Add
            </button>
          </div>
        </div>
      </Section>

      {/* Alert types */}
      <Section title="Alert Types">
        <Row
          label="Instant lead alert"
          sub="Email within seconds of a new lead"
          right={<Toggle id="instant" />}
        />
        <Row
          label="Daily digest"
          sub="Summary email every morning at 8am"
          right={<Toggle id="digest" />}
        />
        <Row
          label="SMS text alerts"
          sub="Text your phone for leads scored 700+"
          right={<Toggle id="sms" />}
        />
        <Row
          label="Going-cold reminder"
          sub="Alert if a new lead isn't called within 2 hours"
          right={<Toggle id="cold" />}
        />
      </Section>

      {/* Lead filters */}
      <Section title="Lead Filters">
        <Row
          label="Minimum credit score"
          sub="Only receive leads at or above this range"
          right={
            <select
              value={minScore}
              onChange={e => setMinScore(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              {['600','620','640','660','680','700','720'].map(s => (
                <option key={s} value={s}>{s}+</option>
              ))}
            </select>
          }
        />
        <div className="px-6 py-4">
          <p className="text-sm font-medium text-gray-900 mb-3">Loan types</p>
          <div className="flex flex-wrap gap-2">
            {['Purchase', 'Refinance', 'HELOC', 'Cash-out Refi'].map(type => (
              <button
                key={type}
                onClick={() => toggleLoan(type)}
                className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
                  loanTypes.includes(type)
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </Section>

      <button className="btn-primary w-full justify-center py-3">
        Save Settings
      </button>
    </div>
  )
}
