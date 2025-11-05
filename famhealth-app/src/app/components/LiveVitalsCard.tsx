import React from 'react';
import { vitals, Vital } from '../lib/mockData';

const LiveVitalsCard = () => {
  return (
    <div className="col-span-2 flex flex-col gap-4 rounded-xl bg-white/50 dark:bg-white/10 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold leading-tight tracking-[-0.015em]">Live Vitals</h3>
        <p className="text-xs text-text-light/70 dark:text-text-dark/70">
          Last synced: 2 mins ago
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {vitals.map((vital: Vital) => (
          <div key={vital.name} className="flex flex-col gap-1 rounded-lg bg-white/50 dark:bg-white/10 p-3">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined !text-base">{vital.icon}</span>
              <p className="text-xs font-semibold">{vital.name}</p>
            </div>
            <p className="text-xl font-bold">
              {vital.value}{' '}
              {vital.unit && (
                <span className="text-sm font-normal text-text-light/70 dark:text-text-dark/70">
                  {vital.unit}
                </span>
              )}
            </p>
            <img
              className="h-6 w-full object-contain self-end"
              src={vital.graphUrl}
              alt={`A small graph showing ${vital.name} fluctuations.`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveVitalsCard;
