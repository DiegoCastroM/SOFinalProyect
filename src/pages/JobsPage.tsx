import { useState } from 'react'
import JobsTable from '../components/jobs/JobsTable'
import Modal from '../components/shared/Modal'
import { useJobs } from '../hooks/useJobs'
import type { Job } from '../types'

type FilterState = 'ALL' | 'RUNNING' | 'PENDING' | 'COMPLETED' | 'FAILED'

function JobsPage() {
  const { jobs, loading, error, submitJob } = useJobs()
  const [filter, setFilter] = useState<FilterState>('ALL')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  const filteredJobs = jobs.filter(j => {
    const matchesState = filter === 'ALL' || j.state === filter
    const matchesSearch =
      j.id.includes(search) ||
      j.name.toLowerCase().includes(search.toLowerCase()) ||
      j.user.toLowerCase().includes(search.toLowerCase())
    return matchesState && matchesSearch
  })

  const filters: FilterState[] = ['ALL', 'RUNNING', 'PENDING', 'COMPLETED', 'FAILED']

  if (error) return <p className="error-msg">Error al cargar jobs: {error}</p>

  return (
    <div className="content">

      {/* HEADER */}
      <div className="section-header">
        <h2 className="section-title">Jobs</h2>
        <button className="new-job-btn" onClick={() => setModalOpen(true)}>
          <i className="fa-solid fa-plus" /> Nuevo Job
        </button>
      </div>

      {/* FILTROS Y BÚSQUEDA */}
      <div className="jobs-toolbar">
        <div className="search-wrap">
          <i className="fa-solid fa-magnifying-glass" />
          <input
            className="search-input"
            type="text"
            placeholder="Buscar por ID, nombre o usuario..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active-filter' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* TABLA */}
      {loading ? (
        <p>Cargando jobs...</p>
      ) : filteredJobs.length === 0 ? (
        <p className="empty-msg">No hay jobs que coincidan con la búsqueda.</p>
      ) : (
        <JobsTable jobs={filteredJobs} />
      )}

      {/* MODAL NUEVO JOB */}
<Modal
  isOpen={modalOpen}
  onClose={() => setModalOpen(false)}
  onSubmit={submitJob}
  title="Crear Nuevo Job"
>
  <div className="form-group">
    <label>Nombre del Job</label>
    <input type="text" className="form-input" placeholder="Ej: simulation_01" />
  </div>
  <div className="form-group">
    <label>CPUs</label>
    <input type="number" className="form-input" defaultValue={4} min={1} max={64} />
  </div>
  <div className="form-group">
    <label>Memoria</label>
    <select className="form-input">
      <option value="4G">4 GB</option>
      <option value="8G">8 GB</option>
      <option value="16G">16 GB</option>
    </select>
  </div>
  <div className="form-group">
    <label>Nodo</label>
    <select className="form-input">
      <option value="andes">Andes</option>
      <option value="quilla">Quilla</option>
    </select>
  </div>
</Modal>
    </div>
  )
}

export default JobsPage