import React, { useState } from 'react';
import OperationsMap from '../../components/dashboard/OperationsMap';
import FleetMonitor from '../../components/liveOperations/FleetMonitor';
import SelectedBusCard from '../../components/liveOperations/SelectedBusCard';
import ControllerSummary from '../../components/liveOperations/ControllerSummary';
import IncidentTable from '../../components/liveOperations/IncidentTable';
import ActivityFeed from '../../components/liveOperations/ActivityFeed';
import Card from '../../components/common/Card';

// Mock Data
import fleet from '../../data/fleet';
import activityFeed from '../../data/activityFeed';

const LiveOperations = () => {
  const [selectedBus, setSelectedBus] = useState(fleet.find(b => b.id === 'Bus-143') || fleet[0]);

  const handleSelectBus = (bus) => {
    setSelectedBus(bus);
  };

  // Compute summary stats from fleet data
  const activeBuses = fleet.filter(b => b.status !== 'OFFLINE').length;
  const avgDelay = (fleet.filter(b => b.delay && b.delay.startsWith('+'))
    .map(b => parseFloat(b.delay.replace('+', '').replace('m', '')))
    .reduce((sum, d) => sum + d, 0) / Math.max(fleet.filter(b => b.delay && b.delay.startsWith('+')).length, 1)).toFixed(1);
  const routesMonitored = [...new Set(fleet.map(b => b.route))].length;
  const criticalCount = fleet.filter(b => b.status === 'CRITICAL').length;

  const statsCards = [
    { label: 'ACTIVE FLEET', value: String(activeBuses), sub: `↑ ${Math.round((activeBuses / fleet.length) * 100)}%`, color: 'text-primary' },
    { label: 'AVG DELAY', value: `${avgDelay}m`, sub: '● Stable', color: 'text-warning' },
    { label: 'ROUTES MONITORED', value: String(routesMonitored), sub: `of ${routesMonitored + 4}`, color: 'text-primary' },
    { label: 'GPS CONNECTIVITY', value: '99.8%', sub: '▐▐▌', color: 'text-primary' },
    { label: 'ACTIVE INCIDENTS', value: String(criticalCount), sub: 'Critical', color: 'text-critical' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1600px] mx-auto select-none">
      {/* Top Stat Cards Row — Figma: 5 horizontal cards */}
      <section className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4" aria-label="Live Operations KPIs">
        {statsCards.map((stat) => (
          <Card key={stat.label} variant="bordered" className="bg-white !p-4 flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">{stat.label}</span>
            <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            <span className="text-xs text-neutral-500 font-medium">{stat.sub}</span>
          </Card>
        ))}
      </section>

      {/* Main Grid: Map + Fleet Monitor + Activity Feed */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6" aria-label="Live Map & Fleet Monitor">
        {/* Map (2 cols) */}
        <div className="xl:col-span-2">
          <OperationsMap 
            buses={fleet} 
            selectedBusId={selectedBus?.id}
            onSelectBus={handleSelectBus}
            height="h-[500px]"
          />
        </div>

        {/* Right column: Fleet Monitor + Activity Feed */}
        <div className="flex flex-col gap-6">
          <FleetMonitor 
            buses={fleet} 
            selectedBusId={selectedBus?.id}
            onSelectBus={handleSelectBus}
          />
          <ActivityFeed feed={activityFeed} />
        </div>
      </section>

      {/* Bottom: Incidents + Controller Summary */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6" aria-label="Incidents & Controller">
        <div className="xl:col-span-2">
          <IncidentTable />
        </div>
        <div>
          <ControllerSummary />
        </div>
      </section>
    </div>
  );
};

export default LiveOperations;
