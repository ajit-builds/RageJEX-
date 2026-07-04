import React, { useState } from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { AlertCircle, AlertTriangle, Info, BellRing } from 'lucide-react';

const AlertPanel = ({ alerts: initialAlerts = [] }) => {
  const [alertsList, setAlertsList] = useState(initialAlerts);

  const getAlertIcon = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return <AlertCircle size={18} className="text-critical" />;
      case 'HIGH':
        return <AlertTriangle size={18} className="text-warning" />;
      case 'MEDIUM':
        return <AlertTriangle size={18} className="text-warning opacity-75" />;
      default:
        return <Info size={18} className="text-info" />;
    }
  };

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return <Badge variant="danger">Critical</Badge>;
      case 'HIGH':
        return <Badge variant="warning">High</Badge>;
      case 'MEDIUM':
        return <Badge variant="warning">Medium</Badge>;
      default:
        return <Badge variant="default">Low</Badge>;
    }
  };

  const handleDismiss = (id) => {
    setAlertsList(prev => prev.filter(a => a.id !== id));
  };

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BellRing size={18} className="text-critical animate-bounce" />
          <h3 className="text-section font-bold text-primary">Active Alerts</h3>
        </div>
        <span className="text-xs text-neutral-400 font-semibold">{alertsList.length} unresolved</span>
      </div>

      <div className="flex flex-col gap-3.5 max-h-[300px] overflow-y-auto pr-1">
        {alertsList.length === 0 ? (
          <div className="py-8 text-center text-caption text-neutral-400">
            No active alerts in network.
          </div>
        ) : (
          alertsList.map((alert) => (
            <div 
              key={alert.id}
              className={`p-3 border rounded-medium flex items-start gap-3 transition-colors ${
                alert.severity === 'CRITICAL' 
                  ? 'border-red-100 bg-red-50/30' 
                  : alert.severity === 'HIGH' 
                    ? 'border-amber-100 bg-amber-50/20' 
                    : 'border-border-custom bg-surface'
              }`}
            >
              <span className="mt-0.5 select-none">{getAlertIcon(alert.severity)}</span>
              
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-caption text-primary truncate">
                    {alert.title}
                  </span>
                  <span>{getSeverityBadge(alert.severity)}</span>
                </div>
                <p className="text-xs text-neutral-600 mb-2">{alert.message}</p>
                <div className="flex items-center justify-between text-[10px] text-neutral-400 font-semibold">
                  <span>{alert.timeLabel}</span>
                  <button 
                    onClick={() => handleDismiss(alert.id)}
                    className="text-neutral-500 hover:text-primary transition-colors cursor-pointer"
                  >
                    Acknowledge
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};

export default AlertPanel;
