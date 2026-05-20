// src/components/jobs/JobStateChip.tsx

interface JobStateChipProps {
  state: 'RUNNING' | 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  size?: 'sm' | 'md';
}

const stateConfig = {
  RUNNING: {
    label: 'Ejecutando',
    icon: '🟢',
    className: 'status-running'
  },
  PENDING: {
    label: 'En cola',
    icon: '🟡',
    className: 'status-pending'
  },
  COMPLETED: {
    label: 'Completado',
    icon: '✅',
    className: 'status-completed'
  },
  FAILED: {
    label: 'Fallido',
    icon: '❌',
    className: 'status-failed'
  },
  CANCELLED: {
    label: 'Cancelado',
    icon: '⏹️',
    className: 'status-cancelled'
  }
};

export default function JobStateChip({ state, size = 'md' }: JobStateChipProps) {
  const config = stateConfig[state];
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-2.5 py-1';
  
  return (
    <span className={`status-badge ${config.className} ${sizeClass}`}>
      <span className="inline mr-1">{config.icon}</span>
      {config.label}
    </span>
  );
}