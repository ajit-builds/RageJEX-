import React from 'react';
import { CircleDot } from 'lucide-react';

const SystemLog = ({ logs = [] }) => {
  return (
    <div className="flex flex-col gap-4 text-left select-none">
      <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
        System Event Log
      </span>
      <div className="flex flex-col gap-3.5 max-h-[160px] overflow-y-auto pr-1">
        {logs.length === 0 ? (
          <div className="text-caption text-neutral-400">No events logged today.</div>
        ) : (
          logs.map((log, idx) => (
            <div key={idx} className="flex gap-3 relative items-start">
              {idx < logs.length - 1 && (
                <div className="h-full w-0.5 bg-neutral-100 absolute left-2 top-4 -z-10" />
              )}
              <span className="mt-1 text-neutral-400 flex-shrink-0">
                <CircleDot size={12} className={idx === 0 ? "text-primary fill-primary" : ""} />
              </span>
              <div>
                <span className="text-[10px] text-neutral-400 font-semibold block">{log.time}</span>
                <p className="text-xs text-neutral-700 font-medium leading-normal mt-0.5">{log.event}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SystemLog;
