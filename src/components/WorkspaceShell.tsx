import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import RunHistory from './RunHistory'

interface WorkspaceShellProps {
  children: React.ReactNode
}

export default function WorkspaceShell({ children }: WorkspaceShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#fafafa' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: sidebarOpen ? 280 : 0,
          background: '#fff',
          borderRight: '1px solid #eee',
          transition: 'width 0.2s ease',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ padding: 20, borderBottom: '1px solid #eee' }}>
          <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>Copilot</h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#999' }}>AI Growth Analytics</p>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '12px 0', overflow: 'auto' }}>
          <Link
            to="/"
            style={{
              display: 'block',
              padding: '10px 16px',
              color: isActive('/') ? '#0066cc' : '#666',
              textDecoration: 'none',
              borderLeft: isActive('/') ? '3px solid #0066cc' : '3px solid transparent',
              background: isActive('/') ? '#f5f9ff' : 'transparent',
              fontSize: '14px',
              fontWeight: isActive('/') ? '600' : '500',
              transition: 'all 0.2s',
            }}
          >
            🏠 Home
          </Link>
          <Link
            to="/case-study/ai-growth-copilot"
            style={{
              display: 'block',
              padding: '10px 16px',
              color: isActive('/case-study/ai-growth-copilot') ? '#0066cc' : '#666',
              textDecoration: 'none',
              borderLeft: isActive('/case-study/ai-growth-copilot')
                ? '3px solid #0066cc'
                : '3px solid transparent',
              background: isActive('/case-study/ai-growth-copilot') ? '#f5f9ff' : 'transparent',
              fontSize: '14px',
              fontWeight: isActive('/case-study/ai-growth-copilot') ? '600' : '500',
              transition: 'all 0.2s',
            }}
          >
            📊 Case Study
          </Link>
        </nav>

        {/* Run History */}
        <div style={{ borderTop: '1px solid #eee', padding: '12px 16px', overflow: 'auto' }}>
          <RunHistory />
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Bar */}
        <div
          style={{
            padding: '12px 16px',
            background: '#fff',
            borderBottom: '1px solid #eee',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              padding: '4px 8px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
            }}
          >
            ☰
          </button>
          <p style={{ margin: 0, fontSize: '12px', color: '#999' }}>
            Press <kbd style={{ background: '#f0f0f0', padding: '2px 6px', borderRadius: '3px' }}>⌘K</kbd> for commands
          </p>
        </div>

        {/* Page Content */}
        <div
          style={{
            flex: 1,
            overflow: 'auto',
            padding: '24px',
            maxWidth: '1200px',
            width: '100%',
            margin: '0 auto',
          }}
        >
          {children}
        </div>
      </main>
    </div>
  )
}
