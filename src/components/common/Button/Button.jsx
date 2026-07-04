import React from 'react';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // primary, secondary, outline, danger, ghost
  size = 'medium', // small, medium, large
  disabled = false,
  loading = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer active:scale-98 select-none';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed',
    secondary: 'bg-surface border border-border-custom text-primary hover:bg-neutral-100 disabled:text-neutral-400 disabled:bg-neutral-50',
    outline: 'border border-primary text-primary bg-transparent hover:bg-neutral-50 disabled:border-neutral-300 disabled:text-neutral-400',
    danger: 'bg-critical text-white hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed',
    ghost: 'text-primary bg-transparent hover:bg-neutral-100 disabled:text-neutral-400 disabled:bg-transparent'
  };

  const sizes = {
    small: 'px-3 py-1 text-caption h-8',
    medium: 'px-4 py-2 text-body h-10 min-w-[80px]',
    large: 'px-6 py-3 text-section h-12 min-w-[120px]'
  };

  const currentVariant = variants[variant] || variants.primary;
  const currentSize = sizes[size] || sizes.medium;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${currentVariant} ${currentSize} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4 text-current" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </span>
      ) : children}
    </button>
  );
};

export default Button;
