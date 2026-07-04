import React, { useState } from 'react';
import StatusChip from '../common/StatusChip';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

const FleetMonitor = ({ 
  buses = [], 
  selectedBusId,
  onSelectBus 
}) => {
  const [filter, setFilter] = useState('ALL');

  // Filter list of active buses (exclude offline)
  const filteredBuses = buses.filter(bus => {
    if (bus.status === 'OFFLINE') return false;
    if (filter === 'ALL') return true;
    return bus.status === filter;
  }).slice(0, 20); // limit to 20 items for performance

  return (
    <div className="flex flex-col bg-white border border-border-custom rounded-lg select-none text-left overflow-hidden">
      {/* Header — Figma: "Fleet Monitor" with filter/sort icons */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-custom">
        <h3 className="text-base font-bold text-primary">Fleet Monitor</h3>
        <div className="flex items-center gap-2">
          <button className="h-7 w-7 flex items-center justify-center rounded hover:bg-neutral-100 text-neutral-400 cursor-pointer">
            <SlidersHorizontal size={14} />
          </button>
          <button className="h-7 w-7 flex items-center justify-center rounded hover:bg-neutral-100 text-neutral-400 cursor-pointer">
            <ArrowUpDown size={14} />
          </button>
        </div>
      </div>

      {/* Column Headers — Figma: BUS / ROUTE, STATUS, DELAY */}
      <div className="grid grid-cols-3 px-4 py-2 border-b border-border-custom text-[10px] uppercase tracking-wider font-bold text-neutral-400">
        <span>Bus / Route</span>
        <span className="text-center">Status</span>
        <span className="text-right">Delay</span>
      </div>

      {/* Scrollable Vehicle List */}
      <div className="flex-1 max-h-[320px] overflow-y-auto">
        {filteredBuses.length === 0 ? (
          <div className="py-12 text-center text-xs text-neutral-400">
            No matching active vehicles.
          </div>
        ) : (
          filteredBuses.map((bus) => {
            const isSelected = selectedBusId === bus.id;
            return (
              <div
                key={bus.id}
                onClick={() => onSelectBus && onSelectBus(bus)}
                className={`grid grid-cols-3 items-center px-4 py-3 border-b border-border-custom cursor-pointer transition-colors ${
                  isSelected 
                    ? 'bg-neutral-50' 
                    : 'hover:bg-neutral-50'
                }`}
              >
                {/* Bus / Route */}
                <div>
                  <span className="font-bold text-sm text-primary">#{bus.busNumber}</span>
                  <span className="text-[11px] text-neutral-500 block mt-0.5">
                    {bus.route} • {bus.driver.split(' ')[1]?.[0] ? `${bus.driver.split(' ')[0][0]}. ${bus.driver.split(' ')[1]}` : bus.driver}
                  </span>
                </div>

                {/* Status */}
                <div className="flex justify-center">
                  <StatusChip status={bus.status} />
                </div>

                {/* Delay */}
                <div className="text-right">
                  <span className={`text-sm font-bold font-mono ${
                    bus.status === 'CRITICAL' ? 'text-critical' :
                    bus.status === 'DELAYED' ? 'text-warning' :
                    'text-neutral-600'
                  }`}>
                    {bus.delay === 'On Time' ? '0m' : bus.delay}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default FleetMonitor;
