import { cn } from '../../utils/cn';
import { IconBadge } from './Badges';

interface AICardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  gradient?: string;
}

export function AICard({ title, icon, children, className, gradient }: AICardProps) {
  return (
    <div className={cn('card p-5', className)}>
      <div className="flex items-center gap-3 mb-4">
        {icon && (
          <IconBadge
            icon={icon}
            size="sm"
            gradient={gradient || 'linear-gradient(135deg, #6D6BEA, #8B7CF7)'}
          />
        )}
        <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
      </div>
      {children}
    </div>
  );
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

export function ChartCard({ title, subtitle, icon, children, className, actions }: ChartCardProps) {
  return (
    <div className={cn('card p-5', className)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {icon && (
            <IconBadge icon={icon} size="sm" />
          )}
          <div>
            <h3 className="font-semibold text-gray-800">{title}</h3>
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          </div>
        </div>
        {actions && <div>{actions}</div>}
      </div>
      {children}
    </div>
  );
}
