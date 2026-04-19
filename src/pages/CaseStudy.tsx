import { motion } from 'framer-motion'
import { useRuns } from '@/context/RunsContext'
import ArchitectureDiagram from '@/components/ArchitectureDiagram'
import MetricsWidget from '@/components/MetricsWidget'
import RunHistory from '@/components/RunHistory'

export default function CaseStudy() {
  const { addRun, updateRun } = useRuns()

  const runInsight = async () => {
    const run = addRun({
      type: 'growth',
      input: 'Analyze growth metrics',
      output: '',
      state: 'thinking',
    })

    updateRun(run.id, { state: 'thinking' })

    await new Promise((r) => setTimeout(r, 1200))

    updateRun(run.id, {
      state: 'done',
      output: 'Users drop off due to onboarding friction in step 2.',
    })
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
          style={{
            padding: '10px 20px',
            background: '#0066cc',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
          }}
        >
          Run Insight
        </button>

        <p style={{ marginTop: 12 }}>
          Tip: Use <kbd style={{ background: '#f0f0f0', padding: '2px 6px', borderRadius: '3px' }}>⌘K</kbd> to run
          different insight types
        </p>
      </section>

      {/* Run History */}
      <section>
        <RunHistory />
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
