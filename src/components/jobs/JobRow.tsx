// src/components/jobs/JobRow.tsx

import JobStateChip from './JobStateChip';

interface Job {
  id: string;
  name: string;
  user: string;
  state: 'RUNNING' | 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  nodes: string;
  time: string;
  cpus: number;
  memory: string;
}

interface JobRowProps {
  job: Job;
  onClick?: (job: Job) => void;
}

export default function JobRow({ job, onClick }: JobRowProps) {
  const getNodeClass = (nodeName: string) => {
    return nodeName === 'andes' 
      ? 'node-tag andes' 
      : 'node-tag quilla';
  };

  return (
    <tr 
      className="job-row"
      onClick={() => onClick && onClick(job)}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <td className="job-id">{job.id}</td>
      <td className="job-name">
        <span className="job-name-text">{job.name}</span>
      </td>
      <td className="job-user">
        <span className="user-badge">{job.user}</span>
      </td>
      <td className="job-node">
        <span className={getNodeClass(job.nodes)}>{job.nodes}</span>
      </td>
      <td className="job-state">
        <JobStateChip state={job.state} />
      </td>
      <td className="job-time">{job.time}</td>
      <td className="job-cpus">{job.cpus}</td>
      <td className="job-memory">{job.memory}</td>
    </tr>
  );
}