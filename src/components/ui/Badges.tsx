import { cn } from '../../utils/cn';

interface IconBadgeProps {
  icon: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  gradient?: string;
  className?: string;
}

export function IconBadge({ icon, size = 'md', gradient, className }: IconBadgeProps) {
  const sizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-11 h-11 rounded-xl',
    lg: 'w-14 h-14 rounded-2xl',
  };

  return (
    <div
      className={cn('flex items-center justify-center flex-shrink-0 text-white', sizes[size], className)}
      style={{ background: gradient || 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' }}
    >
      {icon}
    </div>
  );
}

interface RiskBadgeProps {
  risk: 'low' | 'medium' | 'high';
  className?: string;
}

export function RiskBadge({ risk, className }: RiskBadgeProps) {
  const styles = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-amber-100 text-amber-800',
    high: 'bg-red-100 text-red-800',
  };

  const labels = { low: '● Low Risk', medium: '◐ Medium Risk', high: '● High Risk' };

  return (
    <span className={cn('text-xs font-semibold px-3 py-1.5 rounded-full', styles[risk], className)}>
      {labels[risk]}
    </span>
  );
}

interface TagProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'primary' | 'blue' | 'gray';
  className?: string;
}

export function Tag({ children, variant = 'primary', className }: TagProps) {
  const styles = {
    success: 'bg-green-100 text-green-800',
    warning: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-800',
    primary: 'bg-violet-100 text-violet-800',
    blue: 'bg-blue-100 text-blue-800',
    gray: 'bg-gray-100 text-gray-600',
  };

  return (
    <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', styles[variant], className)}>
      {children}
    </span>
  );
}
