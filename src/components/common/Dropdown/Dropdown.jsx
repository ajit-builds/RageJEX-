import React from 'react';
import { ChevronDown } from 'lucide-react';

const Dropdown = ({
  label,
  options = [], // [{ value, label }]
  selectedValue,
  onChange,
  placeholder = 'Select...',
  className = '',
  id,
  ...props
}) => {
  return (
    <div className={`relative flex flex-col gap-1.5 text-left ${className}`}>
      {label && (
        <label htmlFor={id} className="text-caption font-semibold text-neutral-700">
          {label}
        </label>
      )}
      <div className="relative w-full">
        <select
          id={id}
          value={selectedValue}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-10 pl-3 pr-10 bg-white border border-border-custom text-primary text-body rounded-medium transition-colors focus:outline-none focus:border-primary appearance-none cursor-pointer"
          {...props}
        >
          {placeholder && <option value="" className="text-primary bg-white">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="text-primary bg-white">
              {opt.label}
            </option>
          ))}
        </select>
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none select-none">
          <ChevronDown size={18} />
        </span>
      </div>
    </div>
  );
};

export default Dropdown;
