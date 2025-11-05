import React from 'react';
import { goals, Goal } from '../lib/mockData';

const TodaysGoalsCard = () => {
  return (
    <div className="col-span-2 flex flex-col gap-4 rounded-xl bg-white/50 dark:bg-white/10 p-4">
      <h3 className="text-lg font-bold leading-tight tracking-[-0.015em]">Today's Goals</h3>
      {goals.map((goal: Goal) => (
        <div key={goal.name} className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <p className="font-medium">{goal.name}</p>
            <p className="text-sm font-semibold">
              {goal.currentValue}
              <span className="font-normal text-text-light/70 dark:text-text-dark/70">
                {' '}
                / {goal.targetValue}
                {goal.unit}
              </span>
            </p>
          </div>
          <div className="h-2 w-full rounded-full bg-primary/20">
            <div
              className="h-2 rounded-full bg-primary"
              style={{ width: `${(goal.currentValue / goal.targetValue) * 100}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodaysGoalsCard;
