import StatCard from '../components/dashboard/StatCard'
import NodeCard from '../components/dashboard/NodeCard'
import ThroughputChart from '../components/dashboard/ThroughputChart'
import JobsTable from '../components/jobs/JobsTable'        // ← esta línea
import QueueList from '../components/dashboard/QueueList'
import LogTerminal from '../components/shared/LogTerminal'
import { useJobs } from '../hooks/useJobs'
import { useNodes } from '../hooks/useNodes'

function DashboardPage() {
  const { jobs, loading: jobsLoading } = useJobs()
  const { nodes, loading: nodesLoading } = useNodes()

  return (
    <div className="content">

      {/* STAT CARDS */}
      <section>
        <h2 className="section-title">Resumen del clúster</h2>
        <div className="stat-grid">
          <StatCard
            label="Jobs en ejecución"
            value={jobs.filter(j => j.state === 'RUNNING').length}
            color="blue"
            icon="fa-play"
          />
          <StatCard
            label="En cola"
            value={jobs.filter(j => j.state === 'PENDING').length}
            color="yellow"
            icon="fa-hourglass-half"
          />
          <StatCard
            label="Completados hoy"
            value={jobs.filter(j => j.state === 'COMPLETED').length}
            color="green"
            icon="fa-check"
          />
          <StatCard
            label="Fallidos hoy"
            value={jobs.filter(j => j.state === 'FAILED').length}
            color="red"
            icon="fa-triangle-exclamation"
          />
        </div>
      </section>

      {/* NODE CARDS */}
      <section>
        <h2 className="section-title">Estado de nodos</h2>
        <div className="node-grid">
          {nodesLoading ? (
            <p>Cargando nodos...</p>
          ) : (
            nodes.map(node => (
              <NodeCard key={node.name} node={node} />
            ))
          )}
        </div>
      </section>

      {/* JOBS TABLE */}
      <section>
        <h2 className="section-title">Jobs activos</h2>
        {jobsLoading ? (
          <p>Cargando jobs...</p>
        ) : (
          <JobsTable jobs={jobs} />
        )}
      </section>

      {/* BOTTOM GRID */}
      <div className="bottom-grid">
        <ThroughputChart />
        <QueueList jobs={jobs.filter(j => j.state === 'PENDING')} />
      </div>

      {/* LOG */}
      <section>
        <h2 className="section-title">Log del sistema</h2>
        <LogTerminal />
      </section>

    </div>
  )
}

export default DashboardPage