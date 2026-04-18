"use client"

import { motion } from "framer-motion"
import ArchitectureDiagram from "@/components/ArchitectureDiagram"
import MetricsWidget from "@/components/MetricsWidget"

export default function CaseStudy() {
  return (
    <main style={{ display: "grid", gap: 40 }}>

      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        AI Growth Copilot
      </motion.h1>

      {/* Impact */}
      <div style={{ display: "flex", gap: 16 }}>
        <div>↓ Reduced hallucinations</div>
        <div>⚡ Lower latency</div>
        <div>$ Cost optimized</div>
      </div>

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
