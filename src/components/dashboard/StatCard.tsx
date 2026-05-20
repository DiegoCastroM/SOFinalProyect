interface StatCardProps {
  label: string;
  value: number | string;
  color?: 'blue' | 'yellow' | 'green' | 'red';
  icon?: string;  // 
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'none';
    description: string;
  };
}

const iconMap: Record<string, string> = {
  'fa-play': '▶️',
  'fa-hourglass-half': '⏳',
  'fa-check': '✅',
  'fa-triangle-exclamation': '⚠️',
  default: '📊'
};

export default function StatCard({ label, value, color = 'blue', icon, trend }: StatCardProps) {
  const getColorClasses = () => {
    switch (color) {
      case 'yellow': return 'border-l-yellow-500';
      case 'green': return 'border-l-green-500';
      case 'red': return 'border-l-red-500';
      default: return 'border-l-blue-500';
    }
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend.direction) {
      case 'up': return '↑';
      case 'down': return '↓';
      default: return '→';
    }
  };

  const getTrendColor = () => {
    if (!trend) return '';
    switch (trend.direction) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className={`stat-card ${getColorClasses()}`}>
      <div className="stat-card-content">
        <div className="stat-header">
          {icon && <span className="stat-icon">{iconMap[icon] || iconMap.default}</span>}
          <p className="stat-label">{label}</p>
        </div>
        <p className="stat-value">{value}</p>
        {trend && (
          <div className="stat-trend">
            <span className={getTrendColor()}>{getTrendIcon()} {trend.value}</span>
            <span className="trend-description">{trend.description}</span>
          </div>
        )}
      </div>
    </div>
  );
}