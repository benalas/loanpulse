import { useState } from 'react'
import { Upload, CheckCircle } from 'lucide-react'

const PROVIDERS = [
  { name: 'Monster Lead Group', format: 'CSV — daily or real-time' },
  { name: 'Credit Plus',        format: 'CSV or webhook' },
  { name: 'Equifax',            format: 'CSV batch or API' },
  { name: 'Experian',           format: 'CSV batch or API' },
]

const COLUMNS = [
  'first_name','last_name','address','city','state',
  'zip','phone','credit_score_range','loan_type','pull_date','language_pref'
]

export default function ImportPage() {
  const [dragging, setDragging] = useState(false)
  const [uploaded, setUploaded] = useState(false)

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    setUploaded(true)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Import Leads</h1>
        <p className="text-sm text-gray-500 mt-0.5">Upload a CSV from your trigger lead provider or connect a live webhook</p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`bg-white rounded-2xl border-2 border-dashed transition-colors mb-5 p-12 text-center ${
          dragging
            ? 'border-brand-500 bg-brand-50'
            : uploaded
            ? 'border-green-300 bg-green-50'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        {uploaded ? (
          <>
            <CheckCircle size={36} className="text-green-500 mx-auto mb-3" />
            <p className="text-base font-medium text-green-700">File imported successfully</p>
            <p className="text-sm text-green-600 mt-1">7 leads added to your pipeline</p>
            <button
              onClick={() => setUploaded(false)}
              className="mt-4 text-sm text-gray-500 underline underline-offset-2"
            >
              Upload another file
            </button>
          </>
        ) : (
          <>
            <Upload size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-base font-medium text-gray-700">Drop your CSV file here</p>
            <p className="text-sm text-gray-400 mt-1 mb-4">or click to browse</p>
            <label className="btn-primary inline-flex cursor-pointer">
              <Upload size={15} /> Choose File
              <input type="file" accept=".csv" className="hidden" onChange={() => setUploaded(true)} />
            </label>
          </>
        )}
      </div>

      {/* Supported providers */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-5">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Supported Providers</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {PROVIDERS.map(p => (
            <div key={p.name} className="flex items-center justify-between px-6 py-3">
              <span className="text-sm font-medium text-gray-800">{p.name}</span>
              <span className="text-xs text-gray-400">{p.format}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Expected columns */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-3">Expected CSV Columns</h2>
        <div className="flex flex-wrap gap-2">
          {COLUMNS.map(col => (
            <span key={col} className="px-2.5 py-1 bg-gray-100 rounded-lg text-xs text-gray-600 font-mono">
              {col}
            </span>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4">
          Missing columns will be left blank. Extra columns are ignored.
          Need a custom mapping? <a href="mailto:support@loanpulse.app" className="text-brand-500 underline underline-offset-2">Contact support</a>.
        </p>
      </div>
    </div>
  )
}
