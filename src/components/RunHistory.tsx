import { useState } from 'react'
import { useRuns, RunType } from '@/context/RunsContext'

export default function RunHistory() {
  const { runs, deleteRun, clearRuns } = useRuns()
  const [filterType, setFilterType] = useState<RunType | 'all'>('all')

  const filteredRuns = filterType === 'all' ? runs : runs.filter((r) => r.type === filterType)

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' })
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h3 style={{ marginBottom: 16 }}>Run History</h3>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {(['all', 'growth', 'bottleneck', 'retention', 'custom'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            style={{
              padding: '6px 12px',
              background: filterType === type ? '#0066cc' : '#fff',
              color: filterType === type ? '#fff' : '#333',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: filterType === type ? '600' : '500',
            }}
          >
            {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Runs List */}
      {filteredRuns.length === 0 ? (
        <p style={{ color: '#999', fontSize: '14px' }}>
          {runs.length === 0
            ? 'No runs yet. Create one using the "Run Insight" button or Cmd+K.'
            : 'No runs match this filter.'}
        </p>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {filteredRuns.map((run) => (
            <div
              key={run.id}
              style={{
                padding: 12,
                background: '#fff',
                border: '1px solid #eee',
                borderRadius: '4px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '2px 8px',
                        background: '#f0f0f0',
                        borderRadius: '3px',
                        fontSize: '11px',
                        fontWeight: '600',
                        color: '#666',
                        textTransform: 'uppercase',
                      }}
                    >
                      {run.type}
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        color: '#999',
                      }}
                    >
                      {formatDate(run.createdAt)} {formatTime(run.createdAt)}
                    </span>
                  </div>
                  <p style={{ margin: '6px 0', fontSize: '13px', color: '#333' }}>
                    <strong>Input:</strong> {run.input}
                  </p>
                  {run.output && (
                    <p style={{ margin: '6px 0', fontSize: '13px', color: '#666' }}>
                      <strong>Output:</strong> {run.output}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteRun(run.id)}
                  style={{
                    padding: '4px 8px',
                    background: '#f5f5f5',
                    border: '1px solid #ddd',
                    borderRadius: '3px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    color: '#666',
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Clear All */}
      {runs.length > 0 && (
        <button
          onClick={() => {
            if (confirm('Clear all run history?')) clearRuns()
          }}
          style={{
            marginTop: 12,
            padding: '6px 12px',
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            color: '#c00',
          }}
        >
          Clear All
        </button>
      )}
    </div>
  )
}
