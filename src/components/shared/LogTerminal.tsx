import { useState, useEffect, useRef } from 'react';

interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
  source?: string;
}

interface LogTerminalProps {
  maxEntries?: number;
  autoScroll?: boolean;
  filter?: 'info' | 'warning' | 'error' | 'success' | 'all';
  title?: string;
}

export default function LogTerminal({ 
  maxEntries = 100, 
  autoScroll = true,
  filter = 'all',
  title = 'Slurm System Log'
}: LogTerminalProps) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isExpanded, setIsExpanded] = useState(true);
  const [filterLevel, setFilterLevel] = useState(filter);
  const logEndRef = useRef<HTMLDivElement>(null);
  const [isAutoScroll, setIsAutoScroll] = useState(autoScroll);

  useEffect(() => {
    const mockLogs: LogEntry[] = [
      { id: '1', timestamp: new Date(Date.now() - 3600000), level: 'info', message: 'Slurm daemon v23.11 iniciado correctamente', source: 'slurmctld' },
      { id: '2', timestamp: new Date(Date.now() - 1800000), level: 'info', message: 'Nodo andes conectado al controlador principal', source: 'slurmd' },
      { id: '3', timestamp: new Date(Date.now() - 900000), level: 'info', message: 'Nodo quilla conectado al controlador principal', source: 'slurmd' },
      { id: '4', timestamp: new Date(Date.now() - 600000), level: 'warning', message: 'Alta carga en nodo quilla (CPU > 80%)', source: 'slurmctld' },
      { id: '5', timestamp: new Date(Date.now() - 300000), level: 'info', message: 'Job 105432 asignado al nodo andes', source: 'slurmctld' },
      { id: '6', timestamp: new Date(Date.now() - 120000), level: 'success', message: 'Job 105429 completado exitosamente', source: 'slurmd' },
      { id: '7', timestamp: new Date(), level: 'error', message: 'Job 105435 falló por Out of Memory en quilla', source: 'slurmd' },
    ];
    
    setLogs(mockLogs);

    const interval = setInterval(() => {
      const newLog: LogEntry = {
        id: Date.now().toString(),
        timestamp: new Date(),
        level: ['info', 'warning', 'info', 'success'][Math.floor(Math.random() * 4)] as any,
        message: `Evento del sistema: ${Math.random() > 0.7 ? 'Job completado' : 'Actualización de estado'}`,
        source: 'slurmctld',
      };
      setLogs(prev => [newLog, ...prev].slice(0, maxEntries));
    }, 10000);

    return () => clearInterval(interval);
  }, [maxEntries]);

  // Auto-scroll al final
  useEffect(() => {
    if (isAutoScroll && logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isAutoScroll]);

  const filteredLogs = logs.filter(log => 
    filterLevel === 'all' ? true : log.level === filterLevel
  );

  const getLevelIcon = (level: string) => {
    switch(level) {
      case 'info': return 'ℹ️';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      case 'success': return '✅';
      default: return '📝';
    }
  };

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'info': return 'text-blue-400';
      case 'warning': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      case 'success': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-PE', { hour12: false });
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div className={`log-terminal ${isExpanded ? 'expanded' : ''}`}>
      <div className="log-header" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="log-header-left">
          <span className="log-icon">🖥️</span>
          <span className="log-title">{title}</span>
          <span className="log-version">slurm v23.11</span>
        </div>
        <div className="log-header-right">
          <button 
            className="log-btn"
            onClick={(e) => { e.stopPropagation(); clearLogs(); }}
          >
            🗑️
          </button>
          <button 
            className="log-btn"
            onClick={(e) => { e.stopPropagation(); setIsAutoScroll(!isAutoScroll); }}
          >
            {isAutoScroll ? '📌' : '📍'}
          </button>
          <button className="log-toggle">{isExpanded ? '▼' : '▲'}</button>
        </div>
      </div>
      
      {isExpanded && (
        <>
          <div className="log-filters">
            {(['all', 'info', 'warning', 'error', 'success'] as const).map(level => (
              <button
                key={level}
                className={`log-filter-btn ${filterLevel === level ? 'active' : ''}`}
                onClick={() => setFilterLevel(level)}
              >
                {level === 'all' ? 'Todos' : level}
              </button>
            ))}
          </div>
          
          <div className="log-content">
            {filteredLogs.length === 0 ? (
              <div className="log-empty">No hay logs para mostrar</div>
            ) : (
              filteredLogs.map(log => (
                <div key={log.id} className="log-entry">
                  <span className="log-time">[{formatTime(log.timestamp)}]</span>
                  <span className={`log-level ${getLevelColor(log.level)}`}>
                    {getLevelIcon(log.level)} {log.level.toUpperCase()}
                  </span>
                  {log.source && <span className="log-source">[{log.source}]</span>}
                  <span className="log-message">{log.message}</span>
                </div>
              ))
            )}
            <div ref={logEndRef} />
          </div>
        </>
      )}
    </div>
  );
}