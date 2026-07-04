import React, { useState } from 'react';
import KPIRow from '../../components/dashboard/KPIRow';
import OperationsMap from '../../components/dashboard/OperationsMap';
import RecommendationPanel from '../../components/dashboard/RecommendationPanel';
import AlertPanel from '../../components/dashboard/AlertPanel';
import RoutePerformanceTable from '../../components/dashboard/RoutePerformanceTable';

// Mock Data imports
import dashboardMetrics from '../../data/dashboard';
import fleet from '../../data/fleet';
import alerts from '../../data/alerts';
import recommendations from '../../data/recommendations';
import routes from '../../data/routes';

const Dashboard = () => {
  const [selectedBus, setSelectedBus] = useState(null);

  const handleSelectBusOnMap = (bus) => {
    setSelectedBus(bus);
    alert(`Selected Bus #${bus.busNumber} (Route ${bus.route}) on Map.`);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1600px] mx-auto select-none">
      {/* KPI Section */}
      <section aria-label="Key Performance Indicators">
        <KPIRow kpis={dashboardMetrics.kpis} />
      </section>

      {/* Main Map & AI Control Grid */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6" aria-label="Operations Overview">
        {/* Operations GIS Map */}
        <div className="xl:col-span-2 flex flex-col justify-between">
          <OperationsMap 
            buses={fleet} 
            selectedBusId={selectedBus?.id}
            onSelectBus={handleSelectBusOnMap}
            height="h-[440px]"
          />
        </div>

        {/* AI Control Center */}
        <div className="flex flex-col justify-between">
          <RecommendationPanel recommendations={recommendations} />
        </div>
      </section>

      {/* Alerts & Route Performance Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" aria-label="Operational Health">
        {/* Alerts Console */}
        <AlertPanel alerts={alerts} />

        {/* Unstable Routes Table */}
        <RoutePerformanceTable routes={routes} />
      </section>
    </div>
  );
};

export default Dashboard;
