import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '../../utils/cn';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { IconBadge } from './Badges';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: React.ReactNode;
  trend?: 'improving' | 'stable' | 'declining';
  sparkline?: number[];
  className?: string;
  gradient?: string;
}

export function StatCard({
  label,
  value,
  unit,
  icon,
  trend,
  sparkline,
  className,
  gradient,
}: StatCardProps) {
  const trendIcon = {
    improving: <TrendingUp className="w-3 h-3 text-green-500" />,
    stable: <Minus className="w-3 h-3 text-amber-500" />,
    declining: <TrendingDown className="w-3 h-3 text-red-500" />,
  };

  const trendColor = {
    improving: 'text-green-600 bg-green-50',
    stable: 'text-amber-600 bg-amber-50',
    declining: 'text-red-600 bg-red-50',
  };

  const sparkData = sparkline?.map((v, i) => ({ i, v }));

  return (
    <div className={cn('card card-hover p-5 flex flex-col gap-3 min-w-0', className)}>
      <div className="flex items-start justify-between">
        <IconBadge icon={icon} size="sm" gradient={gradient} />
        {trend && (
          <span className={cn('flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full', trendColor[trend])}>
            {trendIcon[trend]}
            {trend.charAt(0).toUpperCase() + trend.slice(1)}
          </span>
        )}
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-gray-800">{value}</span>
          {unit && <span className="text-sm text-gray-400">{unit}</span>}
        </div>
        <p className="text-xs text-gray-500 mt-0.5">{label}</p>
      </div>
      {sparkData && sparkData.length > 0 && (
        <div className="h-10">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkData}>
              <Line
                type="monotone"
                dataKey="v"
                stroke="#6D6BEA"
                strokeWidth={2}
                dot={false}
              />
              <Tooltip
                contentStyle={{ display: 'none' }}
                cursor={{ stroke: 'transparent' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

// Skeleton stat card
export function StatCardSkeleton() {
  return (
    <div className="card p-5 flex flex-col gap-3 animate-pulse">
      <div className="skeleton w-8 h-8 rounded-lg" />
      <div className="space-y-2">
        <div className="skeleton h-6 w-16 rounded" />
        <div className="skeleton h-3 w-24 rounded" />
      </div>
      <div className="skeleton h-10 w-full rounded" />
    </div>
  );
}
