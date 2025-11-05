import React from 'react';

interface StatusPillProps {
  metric: string;
  status: 'green' | 'amber' | 'red';
}

const StatusPill: React.FC<StatusPillProps> = ({ metric, status }) => {
  const statusClasses = {
    green: 'bg-green-status/10 text-green-status',
    amber: 'bg-amber-status/10 text-amber-status',
    red: 'bg-red-status/10 text-red-status',
  };

  return (
    <div className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg px-3 ${statusClasses[status]}`}>
      <p className="text-xs font-semibold">{metric}</p>
    </div>
  );
};

export default StatusPill;
