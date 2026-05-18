export const LEADS = []

export const USER = {
  name: 'Benjamin Alas',
  company: 'Nationwide Mortgage Bankers',
  licenseNumber: '2504336',
  location: 'Long Island, New York',
  phone: '(516) 356-4546',
  emails: ['balas@nmbnow.com', 'johnz@nmbnow.com'],
  initials: 'BA',
}

export const STATUS_CONFIG = {
  new:       { label: 'New Lead',       color: 'bg-blue-50 text-blue-700 border border-blue-100' },
  voicemail: { label: 'Voicemail',      color: 'bg-amber-50 text-amber-700 border border-amber-100' },
  interested:{ label: 'Interested',     color: 'bg-green-50 text-green-700 border border-green-100' },
  contacted: { label: 'Contacted',      color: 'bg-gray-100 text-gray-600 border border-gray-200' },
  no_answer: { label: 'No Answer',      color: 'bg-orange-50 text-orange-600 border border-orange-100' },
  lost:      { label: 'Not Interested', color: 'bg-red-50 text-red-600 border border-red-100' },
}

export const SCORE_CONFIG = {
  high: 'bg-green-50 text-green-700',
  mid:  'bg-amber-50 text-amber-700',
  low:  'bg-red-50 text-red-600',
}

export const URGENCY = (pulledMs) => {
  const hrs = (Date.now() - pulledMs) / 3600000
  if (hrs < 2)  return { label: 'Act now', color: 'bg-red-500',   textColor: 'text-red-600' }
  if (hrs < 6)  return { label: 'Warm',    color: 'bg-amber-400', textColor: 'text-amber-600' }
  return             { label: 'Cooling',  color: 'bg-blue-400',  textColor: 'text-blue-500' }
}
