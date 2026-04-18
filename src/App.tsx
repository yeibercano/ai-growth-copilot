import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'

function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'system-ui', background: '#fafafa', minHeight: '100vh' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/case-study/ai-growth-copilot" element={<CaseStudy />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
