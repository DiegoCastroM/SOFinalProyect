interface QueuedJob {
  id: string;
  name: string;
  user: string;
  nodes?: string;
  priority?: number;
  submitTime?: string;
}

interface QueueListProps {
  jobs: QueuedJob[];
  totalSlots?: number;  
}

export default function QueueList({ jobs, totalSlots = 2 }: QueueListProps) {
  const pendingJobs = jobs.filter(job => {
    return true;
  });

  const queueCount = pendingJobs.length;
  const queueText = `${queueCount}/${totalSlots}`;

  const displayJobs = pendingJobs.length > 0 ? pendingJobs : [
    { id: '105433', name: 'weather_forecast', user: 'rcamargo', nodes: 'andes', priority: 10, submitTime: '14:32:15' },
    { id: '105434', name: 'dna_sequencing', user: 'abenites', nodes: 'quilla', priority: 8, submitTime: '14:28:10' },
  ];

  return (
    <div className="queue-card">
      <div className="queue-header">
        <h3>⏳ Cola de espera</h3>
        <span className="queue-badge">{queueText}</span>
      </div>
      
      {displayJobs.length === 0 ? (
        <div className="empty-queue">
          <span>📭</span>
          <p>No hay jobs en cola</p>
        </div>
      ) : (
        <div className="queue-list">
          {displayJobs.map((job, idx) => (
            <div key={job.id} className="queue-item">
              <div className="queue-position">{idx + 1}</div>
              <div className="queue-info">
                <div className="queue-name">{job.name}</div>
                <div className="queue-details">
                  <span>ID: {job.id}</span>
                  <span>Usuario: {job.user}</span>
                  {job.nodes && <span>Nodo: {job.nodes}</span>}
                  {job.priority && <span>Pri: {job.priority}</span>}
                </div>
              </div>
              <div className="queue-status">
                <span className="status-pending-badge">En espera</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}