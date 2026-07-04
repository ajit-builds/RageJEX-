import React from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import StatusChip from '../common/StatusChip';
import { MessageSquare, ShieldAlert, Phone } from 'lucide-react';

const SelectedBusCard = ({ bus }) => {
  if (!bus) {
    return (
      <Card variant="bordered" className="bg-white flex items-center justify-center h-[200px] border border-border-custom shadow-xs select-none">
        <p className="text-caption text-neutral-400">
          Select a vehicle from the monitor list to inspect.
        </p>
      </Card>
    );
  }

  const handleContactDriver = () => {
    alert(`Initiating dispatch radio/text console to Driver: ${bus.driver} on Bus #${bus.busNumber}.`);
  };

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs select-none text-left">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-section font-bold text-primary">Bus #{bus.busNumber}</h3>
            <Badge variant="info">Active {bus.route}</Badge>
          </div>
          <p className="text-xs text-neutral-500 mt-1">Driver: {bus.driver}</p>
        </div>
        <StatusChip status={bus.status} />
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-4 border-y border-border-custom py-3.5 my-1">
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Current Location</span>
          <p className="text-caption font-bold text-primary truncate mt-0.5">{bus.currentStop}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Next Stop</span>
          <p className="text-caption font-bold text-primary truncate mt-0.5">{bus.nextStop}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Telemetry Speed</span>
          <p className="text-caption font-mono font-bold text-primary mt-0.5">{bus.speed}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Headway Delay</span>
          <p className="text-caption font-mono font-bold text-critical mt-0.5">{bus.delay}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2 mt-2">
        <Button 
          variant="secondary" 
          size="small" 
          onClick={handleContactDriver}
          className="flex-1 flex items-center justify-center gap-2 text-xs py-1"
        >
          <MessageSquare size={14} className="flex-shrink-0" />
          <span className="truncate">Send Message</span>
        </Button>
        <Button 
          variant="primary" 
          size="small" 
          onClick={() => alert(`Broadcasting emergency alarm voice channel to Bus #${bus.busNumber}.`)}
          className="flex-1 flex items-center justify-center gap-2 bg-neutral-900 text-white text-xs py-1"
        >
          <Phone size={14} className="flex-shrink-0" />
          <span className="truncate">Voice Dispatch</span>
        </Button>
      </div>
    </Card>
  );
};

export default SelectedBusCard;
