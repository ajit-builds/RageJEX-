import React from 'react';
import Card from '../common/Card';

const KPICard = ({
  title,
  value,
  status = 'default', // success, warning, critical, info, default
  label,
  trend = []
}) => {
  // Render inline sparkline SVG
  const renderSparkline = () => {
    if (!trend || trend.length < 2) return null;
    const width = 64;
    const height = 20;
    const padding = 2;
    const maxVal = Math.max(...trend);
    const minVal = Math.min(...trend);
    const valRange = maxVal === minVal ? 1 : maxVal - minVal;

    const points = trend.map((val, idx) => {
      const x = (idx / (trend.length - 1)) * (width - padding * 2) + padding;
      const y = height - ((val - minVal) / valRange) * (height - padding * 2) - padding;
      return `${x},${y}`;
    }).join(' ');

    const strokeColor = status === 'success' ? '#22C55E' : status === 'critical' ? '#EF4444' : status === 'warning' ? '#F59E0B' : '#3B82F6';

    return (
      <svg className="h-5 w-16 overflow-visible select-none" viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <Card variant="bordered" className="bg-white hover:shadow-md transition-shadow duration-150 flex flex-col justify-between min-h-[120px] select-none !p-4">
      {/* Top: Title label (uppercase, matches Figma) */}
      <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-500 leading-tight">
        {title}
      </span>

      {/* Middle: Large value */}
      <div className="text-[24px] font-bold text-primary leading-tight mt-1">
        {value}
      </div>

      {/* Bottom: Sparkline + Status Label */}
      <div className="flex items-center justify-between mt-2 gap-2">
        <span className="text-[11px] text-neutral-400 font-medium truncate">
          {label}
        </span>
        <div className="flex-shrink-0">
          {renderSparkline()}
        </div>
      </div>
    </Card>
  );
};

export default KPICard;
