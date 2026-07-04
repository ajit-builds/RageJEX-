import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import StatusChip from '../common/StatusChip';
import PerformanceChart from './PerformanceChart';
import SystemLog from './SystemLog';

const SelectedRoutePanel = ({ route }) => {
  if (!route) {
    return (
      <Card variant="bordered" className="bg-white flex items-center justify-center h-full border border-border-custom shadow-xs select-none">
        <p className="text-caption text-neutral-400">
          Select a route from the table to view real-time performance analytics.
        </p>
      </Card>
    );
  }

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-5 border border-border-custom shadow-xs select-none h-full overflow-y-auto">
      {/* Header Info */}
      <div className="flex items-start justify-between border-b border-border-custom pb-3">
        <div className="text-left">
          <div className="flex items-center gap-2">
            <h3 className="text-section font-bold text-primary">{route.name}</h3>
            <Badge variant="info">{route.fleetCount} Active Buses</Badge>
          </div>
          <span className="text-xs text-neutral-500 font-semibold block mt-0.5">{route.description}</span>
        </div>
        <StatusChip status={route.status} />
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-2 gap-4 text-left border-b border-border-custom pb-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Scheduled Spacing</span>
          <p className="text-caption font-bold text-primary mt-0.5">{route.scheduledHeadway}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Actual Spacing</span>
          <p className="text-caption font-bold text-primary mt-0.5">{route.avgHeadway}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Route Distance</span>
          <p className="text-caption font-bold text-primary mt-0.5">{route.distance}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Average Capacity</span>
          <p className="text-caption font-bold text-primary mt-0.5">{route.occupancy}</p>
        </div>
      </div>

      {/* Recharts Diagrams */}
      <PerformanceChart route={route} />

      {/* System event logs */}
      <div className="border-t border-border-custom pt-4">
        <SystemLog logs={route.systemLog} />
      </div>
    </Card>
  );
};

export default SelectedRoutePanel;
