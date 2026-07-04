import React, { useState } from 'react';
import RouteTable from '../../components/routes/RouteTable';
import SelectedRoutePanel from '../../components/routes/SelectedRoutePanel';
import OperationsMap from '../../components/dashboard/OperationsMap';
import { GitBranch, CheckCircle, AlertTriangle, AlertOctagon, Radio, TrendingUp } from 'lucide-react';

// Mock Data
import routes from '../../data/routes';
import fleet from '../../data/fleet';

const Routes = () => {
  const [selectedRoute, setSelectedRoute] = useState(routes.find(r => r.id === 'R-12') || routes[0]);

  const handleSelectRoute = (route) => {
    setSelectedRoute(route);
  };

  // Compute route summary stats
  const totalRoutes = routes.length;
  const healthyCount = routes.filter(r => r.status === 'HEALTHY').length;
  const warningCount = routes.filter(r => r.status === 'DELAYED').length;
  const criticalCount = routes.filter(r => r.status === 'CRITICAL').length;

  const statusCards = [
    { label: 'TOTAL ROUTES', value: totalRoutes, icon: GitBranch, color: 'text-primary' },
    { label: 'HEALTHY', value: healthyCount, icon: CheckCircle, color: 'text-green-600' },
    { label: 'WARNING', value: warningCount, icon: AlertTriangle, color: 'text-yellow-500' },
    { label: 'CRITICAL', value: criticalCount, icon: AlertOctagon, color: 'text-red-500' },
    { label: 'ACTIVE PREDICTIONS', value: routes.length + 2, icon: Radio, color: 'text-primary' },
    { label: 'STABILITY INDEX', value: '94%', icon: TrendingUp, color: 'text-primary' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1600px] mx-auto select-none">
      {/* Top Status Summary Row — Figma: 6 inline stat badges */}
      <section className="flex flex-wrap items-center gap-6" aria-label="Routes Summary">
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

      {/* Main Grid: Map + Route Table + Details Panel */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6" aria-label="Route Map & Table">
        {/* Left 2 cols: Map + Table stacked */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          <OperationsMap 
            buses={fleet.filter(b => b.route === selectedRoute?.id?.replace('Route ', ''))} 
            selectedRouteId={selectedRoute?.id}
            onSelectBus={() => {}}
            height="h-[340px]"
          />
          <RouteTable 
            routes={routes} 
            selectedRouteId={selectedRoute?.id}
            onSelectRoute={handleSelectRoute}
          />
        </div>

        {/* Right 1 col: Selected Route Details */}
        <div className="xl:col-span-1">
          <SelectedRoutePanel route={selectedRoute} />
        </div>
      </section>
    </div>
  );
};

export default Routes;
