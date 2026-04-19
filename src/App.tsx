import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import CommandPalette from './components/CommandPalette'

function App() {
  const handleCommand = (command: string) => {
    console.log('Command executed:', command)
  }

  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'system-ui', background: '#fafafa', minHeight: '100vh' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/case-study/ai-growth-copilot" element={<CaseStudy />} />
          </Routes>
        </div>
        <CommandPalette onRun={handleCommand} />
      </div>
    </BrowserRouter>
  )
}

export default App
