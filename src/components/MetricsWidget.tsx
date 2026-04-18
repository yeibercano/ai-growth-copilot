import { useEffect, useState } from 'react'

export default function MetricsWidget() {
  const [latency, setLatency] = useState(120)
  const [cost, setCost] = useState(0.0021)

  useEffect(() => {
    const id = setInterval(() => {
      setLatency(Math.floor(80 + Math.random() * 120))
      setCost(parseFloat((Math.random() * 0.01).toFixed(4)))
    }, 1200)

    return () => clearInterval(id)
  }, [])

  return (
    <div style={{ padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
      <h3>Live Metrics</h3>
      <p>Latency: {latency}ms</p>
      <p>Cost: ${cost}</p>
    </div>
  )
}
