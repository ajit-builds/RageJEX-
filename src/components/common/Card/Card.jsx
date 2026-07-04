import React from 'react';

const Card = ({
  children,
  variant = 'default', // default, elevated, bordered
  className = '',
  ...props
}) => {
  const baseStyles = 'bg-white rounded-medium p-6 text-left';
  
  const variants = {
    default: 'border border-border-custom shadow-xs',
    elevated: 'border border-border-custom shadow-md',
    bordered: 'border border-border-custom'
  };

  const currentVariant = variants[variant] || variants.default;

  return (
    <div className={`${baseStyles} ${currentVariant} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
