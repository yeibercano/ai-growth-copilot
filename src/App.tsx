import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RunsProvider } from './context/RunsContext'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import CommandPalette from './components/CommandPalette'
import WorkspaceShell from './components/WorkspaceShell'

function App() {
  return (
    <RunsProvider>
      <BrowserRouter>
        <WorkspaceShell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/case-study/ai-growth-copilot" element={<CaseStudy />} />
          </Routes>
        </WorkspaceShell>
        <CommandPalette />
      </BrowserRouter>
    </RunsProvider>
  )
}

export default App
