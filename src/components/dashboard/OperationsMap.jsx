import React, { useState } from 'react';
import Card from '../common/Card';
import MapView from '../common/MapView/MapView';
import { Compass, RefreshCw, Layers } from 'lucide-react';

const OperationsMap = ({ 
  buses = [], 
  selectedBusId = null,
  onSelectBus,
  selectedRouteId = null,
  height = 'h-[440px]' 
}) => {
  const [showRiskZones, setShowRiskZones] = useState(true);
  const [showCongestion, setShowCongestion] = useState(true);

  return (
    <Card variant="bordered" className={`relative bg-neutral-100 p-0 overflow-hidden flex flex-col ${height} border border-border-custom shadow-xs`}>
      {/* Reusable Leaflet Map */}
      <div className="relative flex-1 w-full h-full">
        <MapView 
          buses={buses}
          selectedBusId={selectedBusId}
          onSelectBus={onSelectBus}
          selectedRouteId={selectedRouteId}
          showRiskZones={showRiskZones}
          showCongestionZones={showCongestion}
          height="h-full"
        />
      </div>

      {/* Floating Control Buttons Overlay — Figma styled */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-[1000] select-none">
        {/* Toggle Risk Zones */}
        <button 
          onClick={() => setShowRiskZones(z => !z)}
          className={`h-8 w-8 border rounded-medium shadow-xs flex items-center justify-center cursor-pointer transition-colors ${
            showRiskZones ? 'bg-primary text-white border-primary' : 'bg-white text-primary border-border-custom hover:bg-neutral-50'
          }`}
          title="Toggle Headway Risk Zones"
        >
          <Compass size={16} />
        </button>

        {/* Toggle Congestion Zones */}
        <button 
          onClick={() => setShowCongestion(c => !c)}
          className={`h-8 w-8 border rounded-medium shadow-xs flex items-center justify-center cursor-pointer transition-colors ${
            showCongestion ? 'bg-primary text-white border-primary' : 'bg-white text-primary border-border-custom hover:bg-neutral-50'
          }`}
          title="Toggle Congestion Areas"
        >
          <Layers size={16} />
        </button>

        {/* Center / Reset View */}
        <button 
          onClick={() => {
            // Simply trigger reflow by resetting selection/forces center map
            if (onSelectBus) onSelectBus(null);
          }}
          className="h-8 w-8 bg-white border border-border-custom rounded-medium shadow-xs flex items-center justify-center text-primary hover:bg-neutral-50 cursor-pointer"
          title="Center Network View"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Map Legend Overlay — Figma styled */}
      <div className="absolute bottom-4 right-4 bg-white/95 border border-border-custom p-3 rounded-medium shadow-md text-caption text-left flex flex-col gap-2 z-[1000] select-none max-w-[200px]">
        <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Legend</div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-success" />
            <span className="text-xs text-neutral-600">Healthy Bus</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-warning" />
            <span className="text-xs text-neutral-600">Delayed Bus</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-critical" />
            <span className="text-xs text-neutral-600">Critical Bus</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 border border-dashed border-critical rounded-full bg-red-500/10" />
            <span className="text-xs text-neutral-600">Bunching Risk Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-900 border border-white" />
            <span className="text-xs text-neutral-600">Holding Point</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default OperationsMap;
