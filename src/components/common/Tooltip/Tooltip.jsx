import React from 'react';

const Tooltip = ({
  content,
  children,
  position = 'top', // top, bottom, left, right
  className = ''
}) => {
  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  const currentPosition = positionClasses[position] || positionClasses.top;

  return (
    <div className={`relative group inline-block ${className}`}>
      {children}
      <div 
        className={`absolute hidden group-hover:block z-50 bg-primary text-white text-caption py-1.5 px-3 rounded-small shadow-md max-w-xs text-center border border-neutral-700 pointer-events-none select-none ${currentPosition}`}
      >
        {content}
      </div>
    </div>
  );
};

export default Tooltip;
