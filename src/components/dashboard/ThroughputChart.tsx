// src/components/dashboard/ThroughputChart.tsx

import { useState, useEffect } from 'react';

interface ThroughputData {
  hour: string;
  jobs: number;
}

export default function ThroughputChart() {
  const [data, setData] = useState<ThroughputData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Datos mock según tu diseño - luego se reemplazan con API real
    const mockData: ThroughputData[] = [
      { hour: '00:00', jobs: 12 },
      { hour: '04:00', jobs: 8 },
      { hour: '08:00', jobs: 25 },
      { hour: '12:00', jobs: 42 },
      { hour: '16:00', jobs: 38 },
      { hour: '20:00', jobs: 22 },
    ];
    
    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 500);
  }, []);

  const maxJobs = Math.max(...data.map(d => d.jobs), 1);

  if (loading) {
    return (
      <div className="throughput-chart-card">
        <h3>Throughput de jobs</h3>
        <div className="chart-loading">Cargando gráfico...</div>
      </div>
    );
  }

  return (
    <div className="throughput-chart-card">
      <div className="chart-header">
        <h3>Throughput de jobs</h3>
        <span className="chart-subtitle">últimas 24 horas</span>
      </div>
      <div className="bar-chart">
        {data.map((item, idx) => (
          <div key={idx} className="bar-container">
            <div className="bar-label">{item.hour}</div>
            <div className="bar-wrapper">
              <div 
                className="bar" 
                style={{ height: `${(item.jobs / maxJobs) * 100}%` }}
              />
            </div>
            <div className="bar-value">{item.jobs}</div>
          </div>
        ))}
      </div>
    </div>
  );
}