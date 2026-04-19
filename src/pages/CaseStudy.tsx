import { useState } from 'react'
import { motion } from 'framer-motion'
import ArchitectureDiagram from '@/components/ArchitectureDiagram'
import MetricsWidget from '@/components/MetricsWidget'

type CaseStudyState = 'idle' | 'thinking' | 'done'

export default function CaseStudy() {
  const [state, setState] = useState<CaseStudyState>('idle')
  const [insight, setInsight] = useState('')

  const runInsight = async () => {
    setState('thinking')
    setInsight('Analyzing user behavior...')

    await new Promise((r) => setTimeout(r, 1200))

    setState('done')
    setInsight('Users drop off due to onboarding friction in step 2.')
  }

  return (
    <main style={{ display: 'grid', gap: 40 }}>
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        AI Growth Copilot
      </motion.h1>

      {/* Impact */}
      <div style={{ display: 'flex', gap: 16 }}>
        <div>↓ Reduced hallucinations</div>
        <div>⚡ Lower latency</div>
        <div>$ Cost optimized</div>
      </div>

      {/* Interactive Insight */}
      <section>
        <h2>Run AI Insight</h2>
        <button
          onClick={runInsight}
          disabled={state === 'thinking'}
          style={{
            padding: '10px 20px',
            background: state === 'thinking' ? '#ccc' : '#0066cc',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: state === 'thinking' ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500',
          }}
        >
          {state === 'thinking' ? 'Thinking...' : 'Run Insight'}
        </button>

        <p style={{ marginTop: 12 }}>Status: <strong>{state}</strong></p>

        {insight && (
          <div
            style={{
              marginTop: 20,
              padding: 20,
              background: '#fff',
              border: '1px solid #eee',
              borderRadius: '4px',
            }}
          >
            {insight}
          </div>
        )}
      </section>

      {/* Architecture */}
      <section>
        <h2>Architecture</h2>
        <ArchitectureDiagram />
      </section>

      {/* Metrics */}
      <section>
        <h2>Live System Metrics</h2>
        <MetricsWidget />
      </section>

      {/* Failure cases */}
      <section>
        <h2>Failure Cases</h2>
        <ul>
          <li>Hallucinated insights when context is sparse</li>
          <li>Model routing misclassification under ambiguous inputs</li>
          <li>Latency spikes during expensive model fallback</li>
        </ul>
      </section>

      {/* Embed */}
      <section>
        <h2>Links</h2>
        <p>
          <a href="https://github.com">GitHub Repo</a> | <a href="https://vercel.com">Live Demo</a>
        </p>
      </section>
    </main>
  )
}
