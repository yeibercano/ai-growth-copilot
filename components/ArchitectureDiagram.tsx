export default function ArchitectureDiagram() {
  return (
    <svg width="100%" height="180" viewBox="0 0 800 180">
      <rect x="10" y="40" width="120" height="60" fill="#eee" stroke="#000"/>
      <text x="20" y="75">Events</text>

      <rect x="170" y="40" width="150" height="60" fill="#eee" stroke="#000"/>
      <text x="180" y="75">Context Engine</text>

      <rect x="360" y="40" width="140" height="60" fill="#eee" stroke="#000"/>
      <text x="370" y="75">Model Router</text>

      <rect x="540" y="40" width="120" height="60" fill="#eee" stroke="#000"/>
      <text x="550" y="75">Evaluator</text>

      <rect x="700" y="40" width="80" height="60" fill="#eee" stroke="#000"/>
      <text x="705" y="75">UI</text>

      <line x1="130" y1="70" x2="170" y2="70" stroke="#000"/>
      <line x1="320" y1="70" x2="360" y2="70" stroke="#000"/>
      <line x1="500" y1="70" x2="540" y2="70" stroke="#000"/>
      <line x1="660" y1="70" x2="700" y2="70" stroke="#000"/>
    </svg>
  )
}
