import React from 'react';
import KPICard from './KPICard';

const KPIRow = ({ kpis = [] }) => {
  return (
    <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6 w-full select-none">
      {kpis.map((kpi) => (
        <KPICard
          key={kpi.id}
          title={kpi.title}
          value={kpi.value}
          status={kpi.status}
          label={kpi.label}
          trend={kpi.trend}
        />
      ))}
    </div>
  );
};

export default KPIRow;
