import React from 'react';
import MapView from '../common/MapView/MapView';

const MiniMap = ({ bus }) => {
  if (!bus || bus.status === 'OFFLINE') return null;

  return (
    <div className="flex flex-col gap-2 text-left select-none relative z-10">
      <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
        Live Telemetry Preview
      </span>
      <div className="h-28 bg-neutral-100 border border-border-custom rounded-medium relative overflow-hidden flex items-center justify-center">
        {/* Compact interactive Leaflet map centered on single selected bus */}
        <MapView 
          buses={[bus]}
          selectedBusId={bus.id}
          selectedRouteId={bus.route}
          showRiskZones={false}
          showCongestionZones={false}
          height="h-28"
          interactive={false}
        />

        {/* Floating coordinates tag */}
        <div className="absolute bottom-2 left-2 bg-neutral-900/90 text-[9px] text-white px-2 py-0.5 rounded-small font-mono select-none z-[1000]">
          LAT: {bus.latitude?.toFixed(4)}, LNG: {bus.longitude?.toFixed(4)}
        </div>
      </div>
    </div>
  );
};

export default MiniMap;
