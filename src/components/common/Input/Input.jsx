import React from 'react';

const Input = ({
  label,
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  disabled = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 text-left w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-caption font-semibold text-neutral-700">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full h-10 px-3 bg-white border rounded-medium text-body transition-colors focus:outline-none focus:border-primary disabled:bg-neutral-50 disabled:text-neutral-400 ${
          error ? 'border-critical focus:border-critical' : 'border-border-custom focus:border-primary'
        }`}
        {...props}
      />
      {error && (
        <span className="text-xs text-critical font-medium">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
