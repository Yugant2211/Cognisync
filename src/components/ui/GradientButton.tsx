import { cn } from '../../utils/cn';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
  className?: string;
}

export function GradientButton({ 
  children, 
  size = 'md', 
  variant = 'primary',
  className, 
  ...props 
}: GradientButtonProps) {
  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  if (variant === 'outline') {
    return (
      <button
        className={cn(
          'rounded-full font-semibold border-2 border-primary text-primary',
          'hover:bg-primary hover:text-white transition-all duration-200',
          'hover:-translate-y-0.5 cursor-pointer',
          sizes[size], className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }

  if (variant === 'ghost') {
    return (
      <button
        className={cn(
          'rounded-full font-medium text-primary hover:bg-primary/10',
          'transition-all duration-200 cursor-pointer',
          sizes[size], className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      className={cn(
        'gradient-btn',
        sizes[size],
        className
      )}
      style={{ background: 'linear-gradient(to right, #6D6BEA, #8B7CF7)' }}
      {...props}
    >
      {children}
    </button>
  );
}
