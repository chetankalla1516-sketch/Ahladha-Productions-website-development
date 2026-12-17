import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'text';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    children,
    disabled,
    asChild,
    ...props
  }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-full font-body font-medium transition-all duration-300 ease-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      primary:
        'bg-gold text-ink hover:bg-white hover:text-ink shadow-gold hover:shadow-none',
      outline:
        'border border-white/20 bg-transparent text-white hover:bg-white/5 hover:text-white',
      ghost: 'bg-white/5 text-white hover:bg-white/10',
      text: 'text-gold hover:text-gold underline-offset-4 hover:underline',
    };

    const sizes = {
      sm: 'px-4 py-1.5 text-sm',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    };

    const buttonProps = {
      className: cn(base, variants[variant], sizes[size], className),
      disabled: disabled || isLoading,
      ...props,
    };

    const content = isLoading ? (
      <>
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 2 5.373 2 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        Loading…
      </>
    ) : (
      children
    );

    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<any>;
      return React.cloneElement(child, {
        ref,
        className: cn(child.props.className as string | undefined, buttonProps.className),
      } as Record<string, unknown>);
    }

    return (
      <button ref={ref} {...buttonProps} type={props.type || 'button'}>
        {content}
      </button>
    );
  },
);

Button.displayName = 'Button';
