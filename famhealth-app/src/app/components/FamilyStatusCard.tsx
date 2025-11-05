import React from 'react';
import { familyMembers, FamilyMember } from '../lib/mockData';

const FamilyStatusCard = () => {
  const getStatusColor = (status: 'green' | 'yellow' | 'red') => {
    switch (status) {
      case 'green':
        return 'stroke-status-green';
      case 'yellow':
        return 'stroke-status-yellow';
      case 'red':
        return 'stroke-status-red';
    }
  };

  return (
    <div className="col-span-2 flex flex-col gap-3 rounded-xl bg-white/50 dark:bg-white/10 p-4">
      <h3 className="text-lg font-bold leading-tight tracking-[-0.015em]">Family Status</h3>
      <div className="flex items-center justify-around">
        {familyMembers.map((member: FamilyMember) => (
          <div key={member.name} className="flex flex-col items-center gap-1">
            <div className="relative w-14 h-14">
              <svg className="absolute inset-0 size-full" viewBox="0 0 36 36">
                <path
                  className={`stroke-[3] ${getStatusColor(member.status)}`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                ></path>
              </svg>
              <img
                className="rounded-full size-full object-cover p-1"
                src={member.avatarUrl}
                alt={`Photo of ${member.name}.`}
              />
            </div>
            <p className="text-sm font-medium">{member.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FamilyStatusCard;
