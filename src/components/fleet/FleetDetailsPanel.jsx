import React from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import StatusChip from '../common/StatusChip';
import MiniMap from './MiniMap';
import JourneyTimeline from './JourneyTimeline';
import { MessageSquare, Locate, Video } from 'lucide-react';

const FleetDetailsPanel = ({ bus }) => {
  if (!bus) {
    return (
      <Card variant="bordered" className="bg-white flex items-center justify-center h-full border border-border-custom shadow-xs select-none">
        <p className="text-caption text-neutral-400">
          Select a bus from the table to view real-time diagnostics.
        </p>
      </Card>
    );
  }

  const handleMessage = () => {
    alert(`Initiating dispatch chat with Driver: ${bus.driver} on Bus #${bus.busNumber}.`);
  };

  const handleFocusOnMap = () => {
    alert(`Centering operations map on coordinates [${bus.latitude}, ${bus.longitude}] for Bus #${bus.busNumber}.`);
  };

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs select-none h-full overflow-y-auto">
      {/* Header Info */}
      <div className="flex items-start justify-between border-b border-border-custom pb-3">
        <div className="text-left">
          <div className="flex items-center gap-2">
            <h3 className="text-section font-bold text-primary">Bus #{bus.busNumber}</h3>
            <Badge variant="info">{bus.route}</Badge>
          </div>
          <span className="text-xs text-neutral-500 font-semibold block mt-0.5">Driver: {bus.driver}</span>
        </div>
        <StatusChip status={bus.status} />
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-2 gap-4 text-left border-b border-border-custom pb-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Next Station Stop</span>
          <p className="text-caption font-bold text-primary truncate mt-0.5">{bus.nextStop}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Telemetry Speed</span>
          <p className="text-caption font-mono font-bold text-primary mt-0.5">{bus.speed}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Bus Occupancy</span>
          <p className="text-caption font-bold text-primary mt-0.5">{bus.occupancy}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Corridor Delay</span>
          <p className="text-caption font-mono font-bold text-critical mt-0.5">{bus.delay}</p>
        </div>
      </div>

      {/* MiniMap Preview */}
      <MiniMap bus={bus} />

      {/* Journey Timeline Log */}
      <JourneyTimeline timeline={bus.journeyTimeline} />

      {/* Action CTA Bar */}
      <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-border-custom">
        <div className="flex gap-2">
          <Button 
            variant="secondary" 
            size="small" 
            onClick={handleMessage}
            className="flex-1 flex items-center justify-center gap-2"
          >
            <MessageSquare size={14} />
            Message
          </Button>
          <Button 
            variant="secondary" 
            size="small" 
            onClick={handleFocusOnMap}
            className="flex-1 flex items-center justify-center gap-2"
          >
            <Locate size={14} />
            Focus Map
          </Button>
        </div>
        <Button 
          variant="primary" 
          size="small" 
          onClick={() => alert(`Connecting to forward-facing live video feed of Bus #${bus.busNumber}...`)}
          className="flex items-center justify-center gap-2 bg-neutral-900 text-white w-full"
        >
          <Video size={14} />
          View Live Feed
        </Button>
      </div>
    </Card>
  );
};

export default FleetDetailsPanel;
