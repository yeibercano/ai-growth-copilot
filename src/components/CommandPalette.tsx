import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRuns, RunType } from '@/context/RunsContext'

interface CommandPaletteProps {
  // Command palette executes commands directly via useRuns hook
}

interface Command {
  id: string
  name: string
  description: string
  shortcut: string
  execute: () => void | Promise<void>
}

const INSIGHT_TYPES: { type: RunType; name: string; description: string }[] = [
  { type: 'growth', name: 'Growth Insight', description: 'Analyze user growth patterns' },
  { type: 'bottleneck', name: 'Find Bottlenecks', description: 'Identify system bottlenecks' },
  { type: 'retention', name: 'Retention Analysis', description: 'Analyze user retention' },
]

export default function CommandPalette({}: CommandPaletteProps) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const navigate = useNavigate()
  const { addRun, updateRun } = useRuns()

  const executeInsight = async (type: RunType) => {
    const run = addRun({
      type,
      input: `Run ${type} insight`,
      output: '',
      state: 'thinking',
    })

    updateRun(run.id, { state: 'thinking' })
    await new Promise((r) => setTimeout(r, 1200))

    const insights: Record<RunType, string> = {
      growth: 'Users growing 12% month-over-month. Peak engagement on Tuesdays 2-4pm.',
      bottleneck: 'Users drop off due to onboarding friction in step 2. Recommend A/B testing.',
      retention: 'Day 7 retention is 34%. Power users show 67% retention. Focus on feature adoption.',
      custom: 'Analysis complete.',
    }

    updateRun(run.id, {
      state: 'done',
      output: insights[type],
    })

    setOpen(false)
  }

  const commands: Command[] = [
    {
      id: 'home',
      name: 'Go to Home',
      description: 'Navigate to home page',
      shortcut: '⇧H',
      execute: () => navigate('/'),
    },
    {
      id: 'case-study',
      name: 'Go to Case Study',
      description: 'Navigate to case study page',
      shortcut: '⇧C',
      execute: () => navigate('/case-study/ai-growth-copilot'),
    },
    ...INSIGHT_TYPES.map((insight) => ({
      id: `insight-${insight.type}`,
      name: insight.name,
      description: insight.description,
      shortcut: '',
      execute: () => executeInsight(insight.type),
    })),
  ]

  const filtered = commands.filter(
    (cmd) =>
      cmd.name.toLowerCase().includes(input.toLowerCase()) ||
      cmd.description.toLowerCase().includes(input.toLowerCase())
  )

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
        setInput('')
        setSelectedIndex(0)
      }
      if (e.key === 'Escape') setOpen(false)

      if (!open) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((i) => (i + 1) % filtered.length)
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length)
      }
      if (e.key === 'Enter' && filtered.length > 0) {
        e.preventDefault()
        filtered[selectedIndex].execute()
        setInput('')
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [open, input, selectedIndex, filtered])

  if (!open) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '20vh',
        zIndex: 1000,
      }}
      onClick={() => setOpen(false)}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '8px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
          width: '500px',
          maxHeight: '400px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input */}
        <div style={{ borderBottom: '1px solid #eee', padding: '12px 16px' }}>
          <input
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              setSelectedIndex(0)
            }}
            placeholder="Search commands... (growth, bottleneck, retention, etc.)"
            style={{
              width: '100%',
              padding: '8px 0',
              border: 'none',
              fontSize: '14px',
              outline: 'none',
            }}
            autoFocus
          />
        </div>

        {/* Results */}
        <div style={{ overflowY: 'auto', maxHeight: '320px' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '20px 16px', textAlign: 'center', color: '#999' }}>
              <p style={{ margin: 0, fontSize: '14px' }}>No commands found</p>
            </div>
          ) : (
            filtered.map((cmd, idx) => (
              <button
                key={cmd.id}
                onClick={() => {
                  cmd.execute()
                  setInput('')
                  setOpen(false)
                }}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: 'none',
                  textAlign: 'left',
                  background: selectedIndex === idx ? '#f0f7ff' : 'transparent',
                  cursor: 'pointer',
                  transition: 'background 0.1s',
                  borderBottom: '1px solid #f5f5f5',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>{cmd.name}</div>
                    <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
                      {cmd.description}
                    </div>
                  </div>
                  {cmd.shortcut && (
                    <span
                      style={{
                        fontSize: '11px',
                        background: '#f0f0f0',
                        padding: '2px 6px',
                        borderRadius: '3px',
                        color: '#666',
                      }}
                    >
                      {cmd.shortcut}
                    </span>
                  )}
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            borderTop: '1px solid #eee',
            padding: '8px 12px',
            fontSize: '11px',
            color: '#999',
            display: 'flex',
            gap: 12,
          }}
        >
          <span>↑↓ Navigate</span>
          <span>⏎ Execute</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  )
}
