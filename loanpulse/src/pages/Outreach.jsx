import { useState } from 'react'
import { Phone, Mail, MessageSquare, InboxIcon } from 'lucide-react'
import { LEADS, STATUS_CONFIG } from '../data'

export default function OutreachPage() {
  const [outcome, setOutcome] = useState('voicemail')
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)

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
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-5">Log a Call</h2>
          {LEADS.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
                <InboxIcon size={20} className="text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">No leads yet — import a CSV to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Prospect</label>
                <select className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400">
                  {LEADS.map(l => (
                    <option key={l.id} value={l.id}>{l.name} — {l.city}, {l.state}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Outcome</label>
                <div className="grid grid-cols-2 gap-2">
                  {[['voicemail','Left Voicemail'],['interested','Spoke — Interested'],['contacted','Spoke — Neutral'],['no_answer','No Answer'],['lost','Not Interested']].map(([key, label]) => (
                    <button key={key} onClick={() => setOutcome(key)}
                      className={`text-sm py-2 px-3 rounded-xl border transition-colors text-left ${outcome === key ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Notes</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400"
                  rows={3} placeholder="Call notes, language spoken, next steps..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Follow-up reminder</label>
                <input type="datetime-local" className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400" />
              </div>
              <button onClick={handleSave} className={`w-full py-2.5 rounded-xl text-sm font-medium transition-colors ${saved ? 'bg-green-500 text-white' : 'bg-gray-900 hover:bg-gray-800 text-white'}`}>
                {saved ? '✓ Saved' : 'Save Call Log'}
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-5">Today's Follow-ups</h2>
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
              <Phone size={20} className="text-gray-400" />
            </div>
            <p className="text-sm text-gray-500">No follow-ups scheduled yet.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
