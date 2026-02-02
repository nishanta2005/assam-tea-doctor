import { cn } from '@/lib/utils';
import { SeverityLevel } from '@/types/disease';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

interface SeverityBadgeProps {
  severity: SeverityLevel;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const severityConfig = {
  low: {
    label: 'Low Risk',
    icon: CheckCircle,
    className: 'severity-badge-low',
  },
  medium: {
    label: 'Medium Risk',
    icon: AlertCircle,
    className: 'severity-badge-medium',
  },
  high: {
    label: 'High Risk',
    icon: AlertTriangle,
    className: 'severity-badge-high',
  },
};

const sizeConfig = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

export function SeverityBadge({ severity, showLabel = true, size = 'md' }: SeverityBadgeProps) {
  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        config.className,
        sizeConfig[size]
      )}
    >
      <Icon className={cn(size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-5 w-5')} />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}
