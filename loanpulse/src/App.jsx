import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from './components/Sidebar'
import LeadsPage   from './pages/Leads'
import AlertsPage  from './pages/Alerts'
import OutreachPage from './pages/Outreach'
import ReportsPage from './pages/Reports'
import SettingsPage from './pages/Settings'
import ImportPage  from './pages/Import'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
          {/* Mobile top bar */}
          <header className="lg:hidden sticky top-0 z-10 bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            >
              <Menu size={20} />
            </button>
            <span className="font-semibold text-gray-900 text-sm">LoanPulse</span>
          </header>

          <main className="flex-1">
            <Routes>
              <Route path="/"         element={<LeadsPage />} />
              <Route path="/alerts"   element={<AlertsPage />} />
              <Route path="/outreach" element={<OutreachPage />} />
              <Route path="/reports"  element={<ReportsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/import"   element={<ImportPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
