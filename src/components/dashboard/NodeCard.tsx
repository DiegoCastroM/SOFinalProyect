import type { Node } from '../types'

interface NodeCardProps {
  node: Node;
}

export default function NodeCard({ node }: NodeCardProps) {
  const ramPercent = (node.memUsedGb / node.memTotalGb) * 100;
  
  const getStateBadge = () => {
    switch (node.status) {
      case 'ALLOC': return <span className="state-badge alloc">ALLOC</span>;
      case 'IDLE': return <span className="state-badge idle">IDLE</span>;
      case 'MIX': return <span className="state-badge mix">MIX</span>;
      case 'DOWN': return <span className="state-badge down">DOWN</span>;
      default: return null;
    }
  };

  return (
    <div className="node-card">
      <div className="node-header">
        <div className="node-title">
          <h3 className="node-name">{node.name}</h3>
          <span className="node-ip">{node.ip}</span>
        </div>
        {getStateBadge()}
      </div>
      
      <p className="node-cpu-model">{node.cpu.model}</p>
      
      {/* CPU Info */}
      <div className="node-stat-row">
        <div className="node-stat-info">
          <span className="node-stat-label">CPUs</span>
          <span className="node-stat-value">{node.cpu.allocated}/{node.cpu.cores}</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill blue" 
            style={{ width: `${(node.cpu.allocated / node.cpu.cores) * 100}%` }}
          />
        </div>
      </div>
      
      {/* RAM Info */}
      <div className="node-stat-row">
        <div className="node-stat-info">
          <span className="node-stat-label">RAM</span>
          <span className="node-stat-value">{node.ram.used}/{node.ram.total} GB</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill green" 
            style={{ width: `${ramPercent}%` }}
          />
        </div>
      </div>
      
      {/* Jobs Info */}
      <div className="node-stat-row simple">
        <span className="node-stat-label">Jobs</span>
        <span className="node-stat-value">{node.jobs}</span>
      </div>
      
      {/* Storage (opcional, como "Disco / scratch") */}
      {node.storage && (
        <div className="node-stat-row">
          <div className="node-stat-info">
            <span className="node-stat-label">{node.storage.name}</span>
            <span className="node-stat-value">{node.storage.usedPercent}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill yellow" 
              style={{ width: `${node.storage.usedPercent}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}