import React from 'react';
import Card from '../common/Card';
import { UserCheck, Sparkles, Clock, Target } from 'lucide-react';

const ControllerSummary = () => {
  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs select-none text-left h-[200px]">
      <div>
        <h3 className="text-section font-bold text-primary font-sans">Controller Shift Diagnostics</h3>
        <p className="text-caption text-neutral-500">Live dispatcher checklist</p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 items-center">
        {/* Metric 1 */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-blue-50 border border-blue-200 rounded-medium flex items-center justify-center text-info">
            <Clock size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">Shift Elapsed</span>
            <span className="text-caption font-bold text-primary">04h 32m</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-green-50 border border-green-200 rounded-medium flex items-center justify-center text-success">
            <Target size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">Target Headway</span>
            <span className="text-caption font-bold text-primary">94.8% Stable</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-red-50 border border-red-200 rounded-medium flex items-center justify-center text-critical">
            <UserCheck size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">Actions Audited</span>
            <span className="text-caption font-bold text-primary">12 Resolved</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-amber-50 border border-amber-200 rounded-medium flex items-center justify-center text-warning">
            <Sparkles size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">AI Copilot Sync</span>
            <span className="text-caption font-bold text-primary">Connected</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ControllerSummary;
