import React from 'react';
import { alerts, Alert } from '../lib/mockData';

const WhatsNextCard = () => {
  return (
    <div className="col-span-2 flex flex-col gap-3 rounded-xl bg-white/50 dark:bg-white/10 p-4">
      <h3 className="text-lg font-bold leading-tight tracking-[-0.015em]">What's Next</h3>
      <div className="flex flex-col gap-3">
        {alerts.map((alert: Alert, index: number) => (
          <div key={index} className="flex items-center gap-4 rounded-lg bg-white/50 dark:bg-white/10 p-3">
            <div
              className={`flex size-10 items-center justify-center rounded-full ${alert.iconBgColor} ${alert.iconTextColor}`}
            >
              <span className="material-symbols-outlined !text-2xl">{alert.icon}</span>
            </div>
            <div className="flex flex-col">
              <p className="font-semibold">{`${alert.type}: ${alert.person}`}</p>
              <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                {alert.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatsNextCard;
