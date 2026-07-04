import React from 'react';
import { CircleDot } from 'lucide-react';

const JourneyTimeline = ({ timeline = [] }) => {
  return (
    <div className="flex flex-col gap-4 text-left select-none">
      <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
        Journey Timeline Log
      </span>
      <div className="flex flex-col gap-4 max-h-[160px] overflow-y-auto pr-1">
        {timeline.length === 0 ? (
          <div className="text-caption text-neutral-400">No events logged today.</div>
        ) : (
          timeline.map((event, idx) => (
            <div key={idx} className="flex gap-3 relative items-start">
              {idx < timeline.length - 1 && (
                <div className="h-full w-0.5 bg-neutral-100 absolute left-2 top-4 -z-10" />
              )}
              <span className="mt-1 text-neutral-400 flex-shrink-0">
                <CircleDot size={12} className={idx === timeline.length - 1 ? "text-primary fill-primary" : ""} />
              </span>
              <div>
                <span className="text-[10px] text-neutral-400 font-semibold block">{event.time}</span>
                <p className="text-xs text-neutral-700 font-medium leading-normal mt-0.5">{event.event}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JourneyTimeline;
