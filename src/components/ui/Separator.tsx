import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  variant?: 'hair' | 'default' | 'gold';
  center?: boolean;
}

export const Separator = React.forwardRef<HTMLHRElement, SeparatorProps>(
  ({ className, variant = 'default', center = false, ...props }, ref) => {
    const base = 'border-none mx-0 opacity-40';
    const styles = {
      hair: 'border-t border-white/10 h-[0.5px]',
      default: 'border-t border-white/10 h-px',
      gold: 'border-t border-gold h-px opacity-60',
    };
    return (
      <hr
        ref={ref}
        className={cn(base, styles[variant], center ? 'mx-auto w-[60px]' : 'w-full', className)}
        {...props}
      />
    );
  },
);

Separator.displayName = 'Separator';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  full?: boolean;
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, full = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'mx-auto px-6',
          full ? 'max-w-[1600px]' : 'max-w-[1320px]',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Container.displayName = 'Container';
