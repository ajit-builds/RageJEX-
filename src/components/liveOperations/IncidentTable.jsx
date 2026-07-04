import React, { useState } from 'react';
import Table from '../common/Table';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Card from '../common/Card';

const IncidentTable = () => {
  const [incidents, setIncidents] = useState([
    { id: "INC-901", category: "Engine Overheat", severity: "CRITICAL", location: "Stop #12, Loop Route", status: "OPEN" },
    { id: "INC-902", category: "Parade Blockage", severity: "HIGH", location: "State St Corridor", status: "OPEN" },
    { id: "INC-903", category: "Shift Handover Overlap", severity: "MEDIUM", location: "Yard 4 Handover Yard", status: "OPEN" }
  ]);

  const handleResolve = (id) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === id) {
        return { ...inc, status: "RESOLVED" };
      }
      return inc;
    }));
    alert(`Incident ${id} has been marked as resolved.`);
  };

  const columns = [
    {
      key: 'id',
      header: 'Incident ID',
      className: 'font-semibold',
      render: (row) => <span className="font-mono">{row.id}</span>
    },
    {
      key: 'category',
      header: 'Category',
      render: (row) => <span>{row.category}</span>
    },
    {
      key: 'severity',
      header: 'Severity',
      render: (row) => (
        <Badge variant={row.severity === 'CRITICAL' ? 'danger' : 'warning'}>
          {row.severity}
        </Badge>
      )
    },
    {
      key: 'location',
      header: 'Location',
      render: (row) => <span className="text-neutral-500 font-medium truncate block max-w-[200px]">{row.location}</span>
    },
    {
      key: 'action',
      header: 'Action',
      render: (row) => (
        row.status === 'RESOLVED' ? (
          <span className="text-success text-xs font-bold select-none">✔ Resolved</span>
        ) : (
          <Button 
            variant="secondary" 
            size="small" 
            onClick={() => handleResolve(row.id)}
            className="!min-w-[80px]"
          >
            Resolve
          </Button>
        )
      )
    }
  ];

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs select-none text-left">
      <div>
        <h3 className="text-section font-bold text-primary">Active Incidents</h3>
        <p className="text-caption text-neutral-500">Unresolved operational roadblocks</p>
      </div>

      <div className="overflow-x-auto">
        <Table 
          columns={columns} 
          data={incidents} 
          hoverable={false}
          minWidth="min-w-[600px]"
        />
      </div>
    </Card>
  );
};

export default IncidentTable;
