import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  bordered?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, bordered = true, padding = 'md', children, ...props }, ref) => {
    const paddings = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-lg overflow-hidden transition-all duration-300 ease-premium',
          bordered ? 'border border-white/10 bg-charcoal/30' : 'bg-transparent',
          hover
            ? 'hover:border-gold/50 hover:bg-charcoal/50 hover:shadow-premium-sm'
            : '',
          paddings[padding],
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';

export interface CardMediaProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  ratio?: number; // width / height
}

export const CardMedia = React.forwardRef<HTMLImageElement, CardMediaProps>(
  ({ className, src, alt, ratio = 16 / 9, ...props }, ref) => {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="block w-full h-full object-cover"
          style={{ aspectRatio: ratio }}
          {...props}
        />
      </div>
    );
  },
);

CardMedia.displayName = 'CardMedia';
