import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({
  placeholder = 'Search buses, routes, drivers...',
  value,
  onChange,
  variant = 'default', // default, compact
  className = '',
  ...props
}) => {
  const isCompact = variant === 'compact';
  
  return (
    <div className={`relative flex items-center w-full ${isCompact ? 'max-w-[280px]' : 'max-w-[480px]'} ${className}`}>
      <span className="absolute left-3 text-neutral-400 select-none pointer-events-none">
        <Search size={isCompact ? 16 : 20} />
      </span>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-white border border-border-custom text-primary rounded-medium transition-colors focus:outline-none focus:border-primary pl-10 pr-4 ${
          isCompact ? 'h-9 text-caption' : 'h-10 text-body'
        }`}
        {...props}
      />
    </div>
  );
};

export default SearchBar;
