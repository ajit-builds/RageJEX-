import React, { useState } from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { Check, X, Sparkles } from 'lucide-react';

const RecommendationPanel = ({ 
  recommendations: initialRecommendations = [] 
}) => {
  const [items, setItems] = useState(initialRecommendations);

  const handleAction = (id, action) => {
    // Modify local state to simulate interactive approval/rejection
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: action };
      }
      return item;
    }));
    alert(`AI suggestion #${id} has been ${action.toLowerCase()}.`);
  };

  const activeItems = items.filter(i => i.status === 'QUEUED');

  return (
    <Card variant="bordered" className="bg-white flex flex-col gap-4 border border-border-custom shadow-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-info animate-pulse" />
          <h3 className="text-section font-bold text-primary">AI Control Center</h3>
        </div>
        <Badge variant="info">Active Assists</Badge>
      </div>

      <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-1">
        {activeItems.length === 0 ? (
          <div className="py-8 text-center text-caption text-neutral-400">
            No pending recommendations.
          </div>
        ) : (
          activeItems.map((rec) => (
            <div 
              key={rec.id} 
              className="p-4 border border-border-custom rounded-medium bg-surface text-left flex flex-col gap-2.5 transition-shadow hover:shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                  Conflict ID: #{rec.id}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-info">{rec.confidence}% Confidence</span>
                  <Badge variant={rec.priority.includes('HIGH') ? 'danger' : 'warning'}>
                    {rec.priority.replace(' PRIORITY', '')}
                  </Badge>
                </div>
              </div>

              <div className="text-body font-bold text-primary">
                {rec.title}
              </div>

              <div className="text-caption text-neutral-600">
                {rec.description}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-1.5 justify-end">
                <Button 
                  variant="secondary" 
                  size="small" 
                  onClick={() => handleAction(rec.id, 'REJECTED')}
                  className="!min-w-[70px] hover:border-critical hover:text-critical"
                >
                  <X size={14} className="mr-1" />
                  Dismiss
                </Button>
                <Button 
                  variant="primary" 
                  size="small" 
                  onClick={() => handleAction(rec.id, 'APPROVED')}
                  className="!min-w-[80px] bg-primary text-white"
                >
                  <Check size={14} className="mr-1" />
                  Apply
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};

export default RecommendationPanel;
