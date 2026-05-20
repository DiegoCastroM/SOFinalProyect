import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import DashboardPage from './pages/DashboardPage'
import JobsPage from './pages/JobsPage'
import QueuePage from './pages/QueuePage'
import NodesPage from './pages/NodesPage'
import StatsPage from './pages/StatsPage'
import ScriptsPage from './pages/ScriptsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="queue" element={<QueuePage />} />
        <Route path="nodes" element={<NodesPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="scripts" element={<ScriptsPage />} />
      </Route>
    </Routes>
  )
}

export default App