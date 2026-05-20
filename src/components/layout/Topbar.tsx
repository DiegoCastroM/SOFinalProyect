import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/jobs':      'Jobs',
  '/queue':     'Cola de espera',
  '/nodes':     'Nodos',
  '/stats':     'Estadísticas',
  '/scripts':   'Scripts',
}

function Topbar() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'HPRC Portal'

  function handleRefresh() {
    window.location.reload()
  }

  return (
    <header className="topbar">

      {/* TÍTULO */}
      <div>
        <div className="topbar-title">
          {title}{' '}
          <span className="topbar-sub">/ Universidad del Pacífico</span>
        </div>
      </div>

      {/* DERECHA */}
      <div className="topbar-right">

        {/* ESTADO SLURM */}
        <div className="status-chip">
          <span className="dot" />
          Slurm activo
        </div>

        {/* NOTIFICACIONES */}
        <div className="topbar-btn notif-wrap">
          <i className="fa-regular fa-bell" />
          <div className="notif-dot" />
        </div>

        {/* REFRESH */}
        <button
          className="topbar-btn"
          onClick={handleRefresh}
          title="Actualizar"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <i className="fa-solid fa-rotate" />
        </button>

      </div>
    </header>
  )
}

export default Topbar