interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  rounded?: 'full' | 'md';
}

const variantClasses = {
  primary: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  error: 'bg-red-100 text-red-800',
  info: 'bg-cyan-100 text-cyan-800',
  default: 'bg-gray-100 text-gray-800',
};

const sizeClasses = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-1',
  lg: 'text-base px-3 py-1.5',
};

const roundedClasses = {
  full: 'rounded-full',
  md: 'rounded-md',
};

export default function Badge({ 
  children, 
  variant = 'default', 
  size = 'md', 
  icon,
  rounded = 'full'
}: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 font-medium ${variantClasses[variant]} ${sizeClasses[size]} ${roundedClasses[rounded]}`}>
      {icon && <span className="text-sm">{icon}</span>}
      {children}
    </span>
  );
}