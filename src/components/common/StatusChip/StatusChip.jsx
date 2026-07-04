import React from 'react';

const StatusChip = ({
  status = 'HEALTHY', // HEALTHY, DELAYED, CRITICAL, WARNING, OFFLINE, PREDICTION_ACTIVE, DRIVER_CONTACTED
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold select-none border';
  
  const configs = {
    HEALTHY: {
      bg: 'bg-green-50 text-green-700 border-green-200',
      dot: 'bg-success'
    },
    DELAYED: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-warning'
    },
    CRITICAL: {
      bg: 'bg-red-50 text-red-700 border-red-200',
      dot: 'bg-critical'
    },
    WARNING: {
      bg: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      dot: 'bg-amber-500'
    },
    OFFLINE: {
      bg: 'bg-neutral-50 text-neutral-500 border-neutral-200',
      dot: 'bg-neutral-400'
    },
    PREDICTION_ACTIVE: {
      bg: 'bg-blue-50 text-blue-700 border-blue-200',
      dot: 'bg-info'
    },
    DRIVER_CONTACTED: {
      bg: 'bg-neutral-100 text-neutral-800 border-neutral-300',
      dot: 'bg-neutral-600'
    }
  };

  // Safe fallback
  const config = configs[status] || configs.HEALTHY;

  return (
    <span className={`${baseStyles} ${config.bg} ${className}`} {...props}>
      <span className={`h-2 w-2 rounded-full ${config.dot}`} />
      <span>{status.replace('_', ' ')}</span>
    </span>
  );
};

export default StatusChip;
