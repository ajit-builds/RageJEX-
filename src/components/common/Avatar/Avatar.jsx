import React from 'react';

const Avatar = ({
  src,
  initials = 'AS',
  name = 'User Avatar',
  size = 'medium', // small, medium, large
  className = '',
  ...props
}) => {
  const sizes = {
    small: 'h-8 w-8 text-xs',
    medium: 'h-10 w-10 text-caption',
    large: 'h-12 w-12 text-section'
  };

  const currentSize = sizes[size] || sizes.medium;

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden bg-neutral-200 border border-border-custom font-semibold text-neutral-700 select-none ${currentSize} ${className}`}
      title={name}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;
