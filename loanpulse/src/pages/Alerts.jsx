import { UserPlus, PhoneCall, Clock, CheckCircle } from 'lucide-react'

const ACTIVITY = [
  {
    type: 'lead',
    icon: UserPlus,
    iconBg: 'bg-blue-50 text-blue-500',
    title: 'New lead: Maria Gonzalez — Hempstead, NY',
    sub: 'Purchase mortgage · Score 700–720 · Spanish preferred',
    emails: ['carlos@loans.com', 'assistant@loans.com'],
    time: '14 minutes ago',
    action: 'Call Now',
    actionColor: 'bg-green-500 hover:bg-green-600 text-white',
  },
  {
    type: 'lead',
    icon: UserPlus,
    iconBg: 'bg-blue-50 text-blue-500',
    title: 'New lead: James Carter — Freeport, NY',
    sub: 'Purchase mortgage · Score 680–700',
    emails: ['carlos@loans.com', 'assistant@loans.com'],
    time: '41 minutes ago',
    action: 'Call Now',
    actionColor: 'bg-green-500 hover:bg-green-600 text-white',
  },
  {
    type: 'call',
    icon: PhoneCall,
    iconBg: 'bg-green-50 text-green-500',
    title: 'Call logged: David Kim',
    sub: 'Outcome: Left voicemail — follow-up set for tomorrow 10am',
    time: '1 hour ago',
    action: null,
  },
  {
    type: 'lead',
    icon: UserPlus,
    iconBg: 'bg-blue-50 text-blue-500',
    title: 'New lead: Sofia Reyes — Valley Stream, NY',
    sub: 'Purchase mortgage · Score 720–740 · Spanish preferred',
    emails: ['carlos@loans.com', 'assistant@loans.com'],
    time: '2 hours ago',
    action: 'Call Now',
    actionColor: 'bg-green-500 hover:bg-green-600 text-white',
  },
  {
    type: 'warn',
    icon: Clock,
    iconBg: 'bg-amber-50 text-amber-500',
    title: 'Lead going cold: Robert Thompson',
    sub: 'No contact in 4 hours — conversion rate drops sharply after 6 hours',
    time: '3 hours ago',
    action: 'Call Now',
    actionColor: 'bg-amber-500 hover:bg-amber-600 text-white',
  },
  {
    type: 'call',
    icon: CheckCircle,
    iconBg: 'bg-green-50 text-green-500',
    title: 'Ana Torres marked as Interested',
    sub: 'Spoke in Spanish — sending rate sheet',
    time: '5 hours ago',
    action: null,
  },
]

export default function AlertsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Alerts</h1>
        <p className="text-sm text-gray-500 mt-0.5">Real-time activity feed — every lead notification, call log, and reminder</p>
      </div>

      {/* Email delivery note */}
      <div className="bg-brand-50 border border-brand-100 rounded-2xl px-5 py-4 mb-6">
        <p className="text-sm text-brand-700">
          <span className="font-medium">Email alerts active</span> — new leads are sent instantly to{' '}
          <span className="font-medium">carlos@loans.com</span> and{' '}
          <span className="font-medium">assistant@loans.com</span>.{' '}
          <a href="/settings" className="underline underline-offset-2">Manage emails →</a>
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
        {ACTIVITY.map((item, i) => {
          const Icon = item.icon
          return (
            <div key={i} className="flex items-start gap-4 px-5 py-4">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${item.iconBg}`}>
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{item.title}</p>
                <p className="text-sm text-gray-500 mt-0.5">{item.sub}</p>
                {item.emails && (
                  <p className="text-xs text-gray-400 mt-1">
                    ✉ Sent to: {item.emails.join(', ')}
                  </p>
                )}
                <p className="text-xs text-gray-400 mt-1">{item.time}</p>
              </div>
              {item.action && (
                <button className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${item.actionColor}`}>
                  {item.action}
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
