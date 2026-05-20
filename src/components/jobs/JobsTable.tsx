import { useState } from 'react';
import JobRow from './JobRow';
import type { Job } from '../../types';

interface JobsTableProps {
  jobs: Job[];
  onJobClick?: (job: Job) => void;
  showFilters?: boolean;
}

type FilterType = 'ALL' | 'RUNNING' | 'PENDING' | 'COMPLETED';

export default function JobsTable({ jobs, onJobClick, showFilters = true }: JobsTableProps) {
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredJobs = jobs.filter(job => {
    if (filter !== 'ALL' && job.state !== filter) return false;
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return job.id.includes(term) || job.name.toLowerCase().includes(term);
    }
    
    return true;
  });

  const displayJobs = filter === 'ALL' && !searchTerm 
    ? filteredJobs.filter(j => j.state === 'RUNNING' || j.state === 'PENDING')
    : filteredJobs;

  const getFilterCount = (state: FilterType) => {
    if (state === 'ALL') return jobs.length;
    return jobs.filter(j => j.state === state).length;
  };

  return (
    <div className="jobs-section">
      {showFilters && (
        <div className="jobs-section-header">
          <div className="jobs-search">
            <input
              type="text"
              placeholder="Buscar por ID, nombre o usuario..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="filter-buttons">
              <button
                className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
                onClick={() => setFilter('ALL')}
              >
                Todos ({getFilterCount('ALL')})
              </button>
              <button
                className={`filter-btn ${filter === 'RUNNING' ? 'active' : ''}`}
                onClick={() => setFilter('RUNNING')}
              >
                🟢 Running ({getFilterCount('RUNNING')})
              </button>
              <button
                className={`filter-btn ${filter === 'PENDING' ? 'active' : ''}`}
                onClick={() => setFilter('PENDING')}
              >
                🟡 Pending ({getFilterCount('PENDING')})
              </button>
            </div>
          </div>
          <button className="new-job-btn">
            + Nuevo Job
          </button>
        </div>
      )}

      <div className="jobs-table-container">
        <table className="jobs-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Usuario</th>
              <th>Nodo</th>
              <th>Estado</th>
              <th>Tiempo</th>
              <th>CPUs</th>
              <th>Memoria</th>
            </tr>
          </thead>
          <tbody>
            {displayJobs.length === 0 ? (
              <tr>
                <td colSpan={8} className="empty-table">
                  <span>📭</span>
                  <p>No hay jobs que coincidan con los filtros</p>
                </td>
              </tr>
            ) : (
              displayJobs.map(job => (
                <JobRow key={job.id} job={job} onClick={onJobClick} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}