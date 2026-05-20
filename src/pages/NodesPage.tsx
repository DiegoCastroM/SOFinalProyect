import { useNodes } from '../hooks/useNodes'
import NodeCard from '../components/dashboard/NodeCard'
import type { Node } from '../types'

function NodesPage() {
  const { nodes, loading, error } = useNodes()

  if (error) return <p className="error-msg">Error al cargar nodos: {error}</p>

  const totalCpus = nodes.reduce((acc, n) => acc + n.cpuTotal, 0)
  const usedCpus  = nodes.reduce((acc, n) => acc + n.cpuUsed, 0)
  const totalMem  = nodes.reduce((acc, n) => acc + n.memTotalGb, 0)
  const usedMem   = nodes.reduce((acc, n) => acc + n.memUsedGb, 0)
  const onlineNodes = nodes.filter(n => n.status !== 'DOWN').length

  return (
    <div className="content">

      {/* HEADER */}
      <div className="section-header">
        <h2 className="section-title">Nodos del clúster</h2>
        <span className="section-subtitle">sinfo — actualización automática cada 30s</span>
      </div>

      {/* RESUMEN GLOBAL */}
      <div className="stat-grid">
        <div className="stat-card green">
          <div className="stat-label">Nodos en línea</div>
          <div className="stat-value green">{onlineNodes}/{nodes.length}</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">CPUs en uso</div>
          <div className="stat-value blue">{usedCpus}/{totalCpus}</div>
          <div className="stat-delta">{Math.round((usedCpus / totalCpus) * 100)}% utilización</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-label">Memoria en uso</div>
          <div className="stat-value yellow">{usedMem}/{totalMem} GB</div>
          <div className="stat-delta">{Math.round((usedMem / totalMem) * 100)}% utilización</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Nodos caídos</div>
          <div className="stat-value red">
            {nodes.filter(n => n.status === 'DOWN').length}
          </div>
        </div>
      </div>

      {/* CARDS DE NODOS */}
      {loading ? (
        <p>Cargando nodos...</p>
      ) : nodes.length === 0 ? (
        <p className="empty-msg">No se encontraron nodos registrados.</p>
      ) : (
        <div className="node-grid">
          {nodes.map(node => (
            <NodeCard key={node.name} node={node} />
          ))}
        </div>
      )}

      {/* TABLA DETALLADA */}
      <section>
        <h2 className="section-title">Detalle por nodo</h2>
        <div className="jobs-container">
          <table className="jobs-table">
            <thead>
              <tr>
                <th>Nodo</th>
                <th>IP</th>
                <th>Estado</th>
                <th>CPUs</th>
                <th>Memoria</th>
                <th>Disco</th>
                <th>Jobs activos</th>
                <th>CPU %</th>
                <th>Mem %</th>
              </tr>
            </thead>
            <tbody>
              {nodes.map(node => (
                <tr key={node.name}>
                  <td className="job-name">{node.name}</td>
                  <td className="job-user">{node.ip}</td>
                  <td>
                    <span className={`job-state ${statusClass(node.status)}`}>
                      <span className="state-dot" />
                      {node.status}
                    </span>
                  </td>
                  <td className="job-cpu">{node.cpuUsed}/{node.cpuTotal}</td>
                  <td className="job-cpu">{node.memUsedGb}/{node.memTotalGb} GB</td>
                  <td className="job-cpu">{node.diskPct}%</td>
                  <td className="job-cpu">{node.jobs}</td>
                  <td>
                    <div className="bar-track" style={{ width: '80px' }}>
                      <div
                        className={`bar-fill cpu`}
                        style={{ width: `${Math.round((node.cpuUsed / node.cpuTotal) * 100)}%` }}
                      />
                    </div>
                  </td>
                  <td>
                    <div className="bar-track" style={{ width: '80px' }}>
                      <div
                        className={`bar-fill mem ${node.memUsedGb / node.memTotalGb > 0.8 ? 'warn' : ''}`}
                        style={{ width: `${Math.round((node.memUsedGb / node.memTotalGb) * 100)}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  )
}

function statusClass(status: Node['status']): string {
  if (status === 'ALLOC')  return 'state-running'
  if (status === 'IDLE')   return 'state-pending'
  if (status === 'MIXED')  return 'state-pending'
  if (status === 'DOWN')   return 'state-failed'
  return 'state-pending'
}

export default NodesPage