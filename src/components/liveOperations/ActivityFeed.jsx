import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { MessageSquare, AlertTriangle, Cpu, CircleDot } from 'lucide-react';

const ActivityFeed = ({ feed = [] }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'INCIDENT':
        return <AlertTriangle size={16} className="text-critical" />;
      case 'MESSAGE':
        return <MessageSquare size={16} className="text-info" />;
      default:
        return <Cpu size={16} className="text-neutral-500" />;
    }
  };

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs select-none text-left h-[300px]">
      <div>
        <h3 className="text-section font-bold text-primary">Operational Log Stream</h3>
        <p className="text-caption text-neutral-500">Real-time system actions audit</p>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-4 pr-1">
        {feed.map((act) => (
          <div key={act.id} className="flex gap-3 relative items-start">
            {/* Left timeline connector bar */}
            <div className="h-full w-0.5 bg-neutral-100 absolute left-4.5 top-8 -z-10" />
            
            <div className="h-9 w-9 bg-neutral-50 border border-border-custom rounded-full flex items-center justify-center flex-shrink-0 select-none">
              {getActivityIcon(act.type)}
            </div>

            <div className="flex-1 text-left">
              <div className="flex items-center justify-between text-[11px] text-neutral-400 font-semibold mb-0.5">
                <span>{act.source}</span>
                <span>{act.timeLabel}</span>
              </div>
              <p className="text-caption text-neutral-700 leading-normal">
                {act.text}
              </p>
              {act.critical && (
                <div className="mt-1 flex">
                  <Badge variant="danger">Action Required</Badge>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ActivityFeed;
