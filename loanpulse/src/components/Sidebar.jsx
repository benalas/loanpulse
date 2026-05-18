import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Bell, Phone, BarChart2,
  Settings, Upload, X, Zap
} from 'lucide-react'
import { USER } from '../data'

const NAV = [
  { to: '/',          icon: LayoutDashboard, label: 'Live Leads' },
  { to: '/alerts',    icon: Bell,            label: 'Alerts' },
  { to: '/outreach',  icon: Phone,           label: 'Outreach' },
  { to: '/reports',   icon: BarChart2,       label: 'Performance' },
  { to: '/settings',  icon: Settings,        label: 'Notifications' },
  { to: '/import',    icon: Upload,          label: 'Import Leads' },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/30 z-20 lg:hidden" onClick={onClose} />
      )}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-100 z-30 flex flex-col transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <div>
              <div className="font-semibold text-gray-900 text-sm leading-tight">LoanPulse</div>
              <div className="text-gray-400 text-xs">Trigger Lead Dashboard</div>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-gray-600 p-1">
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider px-3 mb-2">Main</p>
          {NAV.slice(0, 3).map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
              <Icon size={17} />
              <span className="flex-1">{label}</span>
            </NavLink>
          ))}
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider px-3 mb-2 mt-5">Reports & Settings</p>
          {NAV.slice(3).map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-semibold text-xs flex-shrink-0">
              {USER.initials}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate">{USER.name}</div>
              <div className="text-xs text-gray-400 truncate">NMB · License #{USER.licenseNumber}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
