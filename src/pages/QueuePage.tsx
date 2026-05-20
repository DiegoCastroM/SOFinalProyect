import { useQueue } from '../hooks/useQueue'

function QueuePage() {
  const { queue, loading, error } = useQueue()

  if (error) return <p className="error-msg">Error al cargar la cola: {error}</p>

  return (
    <div className="content">

      {/* HEADER */}
      <div className="section-header">
        <h2 className="section-title">Cola de espera</h2>
        <span className="section-subtitle">squeue — actualización automática cada 10s</span>
      </div>

      {/* RESUMEN */}
      <div className="stat-grid">
        <div className="stat-card yellow">
          <div className="stat-label">Total en cola</div>
          <div className="stat-value yellow">{queue.length}</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Tiempo promedio de espera</div>
          <div className="stat-value blue">
            {queue.length === 0
              ? '—'
              : formatAvgWait(queue.map(j => j.waitSeconds))}
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Próximo en ejecutar</div>
          <div className="stat-value green" style={{ fontSize: '16px' }}>
            {queue[0]?.name ?? '—'}
          </div>
        </div>
      </div>

      {/* TABLA DE COLA */}
      {loading ? (
        <p>Cargando cola...</p>
      ) : queue.length === 0 ? (
        <p className="empty-msg">No hay jobs en cola actualmente.</p>
      ) : (
        <div className="jobs-container">
          <table className="jobs-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Job ID</th>
                <th>Nombre</th>
                <th>Usuario</th>
                <th>Partición</th>
                <th>CPUs</th>
                <th>Memoria</th>
                <th>Tiempo en espera</th>
                <th>Prioridad</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((job, index) => (
                <tr key={job.id}>
                  <td className="job-user">{index + 1}</td>
                  <td className="job-id">{job.id}</td>
                  <td className="job-name">{job.name}</td>
                  <td className="job-user">{job.user}</td>
                  <td>
                    <span className="job-node">{job.partition}</span>
                  </td>
                  <td className="job-cpu">{job.cpu}</td>
                  <td className="job-cpu">{job.mem}</td>
                  <td className="job-time">{formatWait(job.waitSeconds)}</td>
                  <td>
                    <span className={`job-state ${priorityClass(job.priority)}`}>
                      <span className="state-dot" />
                      {job.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  )
}

// utils locales
function formatWait(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function formatAvgWait(waitTimes: number[]): string {
  const avg = Math.floor(waitTimes.reduce((a, b) => a + b, 0) / waitTimes.length)
  return formatWait(avg)
}

function priorityClass(priority: string): string {
  if (priority === 'high') return 'state-running'
  if (priority === 'low') return 'state-failed'
  return 'state-pending'
}

export default QueuePage