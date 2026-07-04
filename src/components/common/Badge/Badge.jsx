import React from 'react';

const Badge = ({
  children,
  variant = 'default', // default, success, warning, danger, info
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider select-none';
  
  const variants = {
    default: 'bg-neutral-100 text-neutral-800 border border-neutral-200',
    success: 'bg-green-50 text-success border border-green-200',
    warning: 'bg-amber-50 text-warning border border-amber-200',
    danger: 'bg-red-50 text-critical border border-red-200',
    info: 'bg-blue-50 text-info border border-blue-200'
  };

  const currentVariant = variants[variant] || variants.default;

  return (
    <span className={`${baseStyles} ${currentVariant} ${className}`} {...props}>
      {children}
    </span>
  );
};

export default Badge;
