import { useState } from 'react'
import { useStats } from '../hooks/useStats'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

type Period = '24h' | '7d' | '30d'

function StatsPage() {
  const [period, setPeriod] = useState<Period>('24h')
  const { stats, loading, error } = useStats(period)

  if (error) return <p className="error-msg">Error al cargar estadísticas: {error}</p>

  const periods: Period[] = ['24h', '7d', '30d']

  return (
    <div className="content">

      {/* HEADER */}
      <div className="section-header">
        <h2 className="section-title">Estadísticas del clúster</h2>
        <div className="filter-group">
          {periods.map(p => (
            <button
              key={p}
              className={`filter-btn ${period === p ? 'active-filter' : ''}`}
              onClick={() => setPeriod(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p>Cargando estadísticas...</p>
      ) : (
        <>
          {/* RESUMEN */}
          <div className="stat-grid">
            <div className="stat-card blue">
              <div className="stat-label">Total jobs ejecutados</div>
              <div className="stat-value blue">{stats.totalJobs}</div>
            </div>
            <div className="stat-card green">
              <div className="stat-label">Tasa de éxito</div>
              <div className="stat-value green">
                {Math.round((stats.completedJobs / stats.totalJobs) * 100)}%
              </div>
            </div>
            <div className="stat-card yellow">
              <div className="stat-label">Tiempo promedio de job</div>
              <div className="stat-value yellow" style={{ fontSize: '20px' }}>
                {stats.avgJobTime}
              </div>
            </div>
            <div className="stat-card red">
              <div className="stat-label">Tasa de fallo</div>
              <div className="stat-value red">
                {Math.round((stats.failedJobs / stats.totalJobs) * 100)}%
              </div>
            </div>
          </div>

          {/* GRÁFICA: THROUGHPUT */}
          <section>
            <h2 className="section-title">Throughput de jobs</h2>
            <div className="chart-card">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={stats.throughput}>
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#8892b0', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#8892b0', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ background: '#0f1525', border: '1px solid rgba(99,132,255,0.2)', borderRadius: 8 }}
                    labelStyle={{ color: '#e8eaf2' }}
                    itemStyle={{ color: '#6384ff' }}
                  />
                  <Legend />
                  <Bar dataKey="andes"  fill="#6384ff" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="quilla" fill="#3dffd0" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* GRÁFICA: USO DE CPU */}
          <section>
            <h2 className="section-title">Utilización de CPU</h2>
            <div className="chart-card">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={stats.cpuUsage}>
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#8892b0', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#8892b0', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={v => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{ background: '#0f1525', border: '1px solid rgba(99,132,255,0.2)', borderRadius: 8 }}
                    labelStyle={{ color: '#e8eaf2' }}
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend />
                  <Line dataKey="andes"  stroke="#6384ff" strokeWidth={2} dot={false} />
                  <Line dataKey="quilla" stroke="#3dffd0" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* GRÁFICA: USO DE MEMORIA */}
          <section>
            <h2 className="section-title">Utilización de memoria</h2>
            <div className="chart-card">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={stats.memUsage}>
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#8892b0', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#8892b0', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={v => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{ background: '#0f1525', border: '1px solid rgba(99,132,255,0.2)', borderRadius: 8 }}
                    labelStyle={{ color: '#e8eaf2' }}
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend />
                  <Line dataKey="andes"  stroke="#ffd166" strokeWidth={2} dot={false} />
                  <Line dataKey="quilla" stroke="#ff6b6b" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

        </>
      )}
    </div>
  )
}

export default StatsPage