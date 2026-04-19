import { createContext, useContext, useState, ReactNode } from 'react'

export type RunType = 'growth' | 'bottleneck' | 'retention' | 'custom'

export interface Run {
  id: string
  type: RunType
  input: string
  output: string
  state: 'idle' | 'thinking' | 'done'
  createdAt: number
}

interface RunsContextType {
  runs: Run[]
  addRun: (run: Omit<Run, 'id' | 'createdAt'>) => Run
  updateRun: (id: string, updates: Partial<Run>) => void
  deleteRun: (id: string) => void
  clearRuns: () => void
  getRun: (id: string) => Run | undefined
  getRunsByType: (type: RunType) => Run[]
}

const RunsContext = createContext<RunsContextType | undefined>(undefined)

export function RunsProvider({ children }: { children: ReactNode }) {
  const [runs, setRuns] = useState<Run[]>([])

  const addRun = (run: Omit<Run, 'id' | 'createdAt'>): Run => {
    const newRun: Run = {
      ...run,
      id: `run-${Date.now()}`,
      createdAt: Date.now(),
    }
    setRuns((prev) => [newRun, ...prev])
    return newRun
  }

  const updateRun = (id: string, updates: Partial<Run>) => {
    setRuns((prev) =>
      prev.map((run) => (run.id === id ? { ...run, ...updates } : run))
    )
  }

  const deleteRun = (id: string) => {
    setRuns((prev) => prev.filter((run) => run.id !== id))
  }

  const clearRuns = () => {
    setRuns([])
  }

  const getRun = (id: string) => {
    return runs.find((run) => run.id === id)
  }

  const getRunsByType = (type: RunType) => {
    return runs.filter((run) => run.type === type)
  }

  return (
    <RunsContext.Provider
      value={{ runs, addRun, updateRun, deleteRun, clearRuns, getRun, getRunsByType }}
    >
      {children}
    </RunsContext.Provider>
  )
}

export function useRuns() {
  const context = useContext(RunsContext)
  if (!context) {
    throw new Error('useRuns must be used within RunsProvider')
  }
  return context
}
