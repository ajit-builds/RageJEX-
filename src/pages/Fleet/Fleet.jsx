import React, { useState } from 'react';
import FleetTable from '../../components/fleet/FleetTable';
import FleetDetailsPanel from '../../components/fleet/FleetDetailsPanel';
import { Bus, CheckCircle, Clock, AlertTriangle, WifiOff, Warehouse } from 'lucide-react';

// Mock Data
import fleet from '../../data/fleet';

const Fleet = () => {
  const [selectedBus, setSelectedBus] = useState(fleet.find(b => b.id === 'Bus-143') || fleet[0]);

  const handleSelectBus = (bus) => {
    setSelectedBus(bus);
  };

  // Compute fleet status summary counts
  const totalFleet = fleet.length;
  const activeCount = fleet.filter(b => b.status === 'HEALTHY').length;
  const delayedCount = fleet.filter(b => b.status === 'DELAYED').length;
  const atRiskCount = fleet.filter(b => b.status === 'CRITICAL').length;
  const offlineCount = fleet.filter(b => b.status === 'OFFLINE').length;
  const depotCount = Math.max(totalFleet - activeCount - delayedCount - atRiskCount - offlineCount, 0);

  const statusCards = [
    { label: 'TOTAL FLEET', value: totalFleet, icon: Bus, color: 'text-primary' },
    { label: 'ACTIVE', value: activeCount, icon: CheckCircle, color: 'text-green-600' },
    { label: 'DELAYED', value: delayedCount, icon: Clock, color: 'text-yellow-500' },
    { label: 'AT RISK', value: atRiskCount, icon: AlertTriangle, color: 'text-red-500' },
    { label: 'OFFLINE', value: offlineCount, icon: WifiOff, color: 'text-neutral-500' },
    { label: 'DEPOT', value: depotCount, icon: Warehouse, color: 'text-primary' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1600px] mx-auto select-none">
      {/* Top Status Summary Row — Figma: 6 inline status badges */}
      <section className="flex flex-wrap items-center gap-6" aria-label="Fleet Summary">
        {statusCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">{stat.label}</span>
              <Icon size={16} className={stat.color} />
              <span className={`text-lg font-bold ${stat.color}`}>{stat.value}</span>
            </div>
          );
        })}
      </section>

      {/* Main Grid: Table + Details Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <FleetTable 
            buses={fleet} 
            selectedBusId={selectedBus?.id}
            onSelectBus={handleSelectBus}
          />
        </div>
        <div className="xl:col-span-1">
          <FleetDetailsPanel bus={selectedBus} />
        </div>
      </div>
    </div>
  );
};

export default Fleet;
