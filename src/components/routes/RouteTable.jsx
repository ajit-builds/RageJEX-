import React from 'react';
import Table from '../common/Table';
import StatusChip from '../common/StatusChip';
import Badge from '../common/Badge';

const RouteTable = ({ 
  routes = [], 
  selectedRouteId, 
  onSelectRoute 
}) => {
  const columns = [
    {
      key: 'name',
      header: 'Route ID',
      className: 'font-semibold w-24',
      render: (row) => <span>{row.name}</span>
    },
    {
      key: 'fleetCount',
      header: 'Active Fleet',
      className: 'w-24 font-mono',
      render: (row) => <span>{row.fleetCount} buses</span>
    },
    {
      key: 'avgHeadway',
      header: 'Avg Headway',
      className: 'w-32 font-mono',
      render: (row) => <span>{row.avgHeadway}</span>
    },
    {
      key: 'avgDelay',
      header: 'Average Delay',
      className: 'w-32 font-mono',
      render: (row) => (
        <span className={row.status === 'CRITICAL' ? 'text-critical font-bold' : 'text-neutral-600 font-bold'}>
          {row.avgDelay}
        </span>
      )
    },
    {
      key: 'risk',
      header: 'Bunching Risk',
      className: 'w-32',
      render: (row) => (
        <span className={`whitespace-nowrap ${row.risk > 70 ? 'text-critical font-bold' : 'text-neutral-600 font-bold'}`}>
          {row.risk}% Risk
        </span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      className: 'w-32',
      render: (row) => <StatusChip status={row.status} />
    }
  ];

  return (
    <div className="flex flex-col gap-4 bg-white border border-border-custom p-6 rounded-medium shadow-xs select-none text-left h-full">
      <div>
        <h3 className="text-section font-bold text-primary">Transit Route Performance</h3>
        <p className="text-caption text-neutral-500">Live corridor performance grid</p>
      </div>

      <div className="overflow-x-auto">
        <Table
          columns={columns}
          data={routes}
          onRowClick={(row) => onSelectRoute && onSelectRoute(row)}
          selectedRouteId={selectedRouteId}
          idKey="id"
        />
      </div>
    </div>
  );
};

export default RouteTable;
