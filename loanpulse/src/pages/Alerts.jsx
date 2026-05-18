import { Bell, Mail } from 'lucide-react'
import { USER } from '../data'

export default function AlertsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Alerts</h1>
        <p className="text-sm text-gray-500 mt-0.5">Real-time activity — every lead notification, call log, and reminder</p>
      </div>

      <div className="bg-brand-50 border border-brand-100 rounded-2xl px-5 py-4 mb-6">
        <p className="text-sm text-brand-700">
          <span className="font-medium">Email alerts active</span> — new leads will be sent instantly to{' '}
          {USER.emails.map((e, i) => (
            <span key={e}><span className="font-medium">{e}</span>{i < USER.emails.length - 1 ? ' and ' : ''}</span>
          ))}.{' '}
          <a href="/settings" className="underline underline-offset-2">Manage emails →</a>
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="py-24 flex flex-col items-center justify-center text-center px-6">
          <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
            <Bell size={24} className="text-gray-400" />
          </div>
          <h3 className="text-base font-medium text-gray-900 mb-2">No activity yet</h3>
          <p className="text-sm text-gray-500 max-w-sm">
            When leads come in, calls are logged, or reminders fire — they'll all appear here in real time.
          </p>
        </div>
      </div>
    </div>
  )
}
