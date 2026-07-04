import React from 'react';
import Table from '../common/Table';
import StatusChip from '../common/StatusChip';
import Card from '../common/Card';

const RoutePerformanceTable = ({ routes = [] }) => {
  // Filter poor performing routes (CRITICAL or DELAYED status)
  const poorRoutes = routes.filter(r => r.status === 'CRITICAL' || r.status === 'DELAYED');

  const columns = [
    {
      key: 'name',
      header: 'Route ID',
      className: 'font-semibold',
      render: (row) => <span>{row.name}</span>
    },
    {
      key: 'avgDelay',
      header: 'Avg Delay',
      render: (row) => <span className="font-mono text-neutral-600 font-bold">{row.avgDelay}</span>
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusChip status={row.status} />
    }
  ];

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs">
      <div>
        <h3 className="text-section font-bold text-primary">Unstable Routes</h3>
        <p className="text-caption text-neutral-500">
          Routes currently failing headway target thresholds.
        </p>
      </div>

      <div className="flex-1 overflow-hidden">
        <Table 
          columns={columns} 
          data={poorRoutes} 
          hoverable={false}
          minWidth="min-w-[360px]"
        />
      </div>
    </Card>
  );
};

export default RoutePerformanceTable;
