import React from 'react';
import { X } from 'lucide-react';
import Button from '../Button';

const Modal = ({
  isOpen = false,
  onClose,
  title = '',
  children,
  className = '',
  ...props
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
      <div 
        className={`bg-white rounded-large shadow-lg max-w-md w-full border border-border-custom flex flex-col text-left ${className}`}
        {...props}
      >
        <div className="flex items-center justify-between p-4 border-b border-border-custom">
          <h3 className="text-section font-semibold text-primary">{title}</h3>
          <button 
            onClick={onClose}
            className="text-neutral-400 hover:text-primary transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6 flex-1 overflow-y-auto max-h-[70vh]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
