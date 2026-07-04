import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  BarChart, 
  Bar, 
  Legend 
} from 'recharts';

const PerformanceChart = ({ route }) => {
  if (!route) return null;

  return (
    <div className="flex flex-col gap-6 w-full select-none text-left">
      {/* Chart 1: Delay Trends */}
      <div>
        <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
          Hourly Average Delay (mins)
        </span>
        <div className="h-48 w-full mt-2 border border-border-custom bg-surface rounded-medium p-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={route.delayTrends} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#9ca3af" fontSize={10} />
              <YAxis stroke="#9ca3af" fontSize={10} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  borderColor: '#e5e7eb',
                  borderRadius: '6px',
                  fontSize: '12px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="delay" 
                stroke="#111111" 
                strokeWidth={2} 
                dot={{ r: 3 }}
                activeDot={{ r: 5 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Headway Deviation */}
      <div>
        <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
          Headway Spacing vs Target (mins)
        </span>
        <div className="h-48 w-full mt-2 border border-border-custom bg-surface rounded-medium p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={route.headwayStability} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="stop" stroke="#9ca3af" fontSize={10} />
              <YAxis stroke="#9ca3af" fontSize={10} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  borderColor: '#e5e7eb',
                  borderRadius: '6px',
                  fontSize: '12px'
                }} 
              />
              <Legend wrapperStyle={{ fontSize: '9px', paddingTop: '4px' }} />
              <Bar dataKey="actual" name="Actual Headway" fill="#3B82F6" radius={[2, 2, 0, 0]} />
              <Bar dataKey="target" name="Target Headway" fill="#111111" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;
