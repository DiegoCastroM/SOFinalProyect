import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/dashboard',  label: 'Dashboard',     icon: 'fa-chart-pie' },
  { path: '/jobs',       label: 'Jobs',           icon: 'fa-list-check',  badge: 'jobs' },
  { path: '/queue',      label: 'Cola de espera', icon: 'fa-clock' },
  { path: '/nodes',      label: 'Nodos',          icon: 'fa-microchip' },
  { path: '/stats',      label: 'Estadísticas',   icon: 'fa-chart-line' },
  { path: '/scripts',    label: 'Scripts',        icon: 'fa-file-code' },
]

const nodes = [
  { name: 'andes',  status: 'online', cores: '32-core' },
  { name: 'quilla', status: 'idle',   cores: '64-core' },
]

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* LOGO */}
      <div className="sidebar-logo">
        <div className="logo-badge">
          <div className="logo-icon">
            <i className="fa-solid fa-server" />
          </div>
          <div className="logo-text">
            <span className="logo-title">HPRC Portal</span>
            <span className="logo-sub">slurm v23.11</span>
          </div>
        </div>
      </div>

      {/* NODOS */}
      <div className="sidebar-cluster">
        <div className="cluster-label">Nodos del clúster</div>
        <div className="cluster-nodes">
          {nodes.map(node => (
            <div key={node.name} className="node-pill">
              <div className={`node-dot dot-${node.status}`} />
              <span className="node-name">{node.name}</span>
              <span className="node-tag">{node.cores}</span>
            </div>
          ))}
        </div>
      </div>

      {/* NAV */}
      <nav className="sidebar-nav">
        <div className="nav-section">Principal</div>
        {navItems.slice(0, 3).map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <i className={`fa-solid ${item.icon}`} />
            {item.label}
          </NavLink>
        ))}

        <div className="nav-section">Recursos</div>
        {navItems.slice(3).map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <i className={`fa-solid ${item.icon}`} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <div className="user-row">
          <div className="user-avatar">RC</div>
          <div className="user-info">
            <div className="user-name">rcamargo</div>
            <div className="user-role">investigador</div>
          </div>
        </div>
      </div>

    </aside>
  )
}

export default Sidebar