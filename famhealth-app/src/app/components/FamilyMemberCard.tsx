import React from 'react';
import { FamilyMember } from '../lib/mockData';
import StatusPill from './StatusPill';

interface FamilyMemberCardProps {
  member: FamilyMember;
}

const FamilyMemberCard: React.FC<FamilyMemberCardProps> = ({ member }) => {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-gray-800/50 p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-[60px] w-[60px] shrink-0"
          style={{ backgroundImage: `url("${member.avatarUrl}")` }}
        ></div>
        <div className="flex flex-1 flex-col justify-center">
          <p className="text-gray-900 dark:text-gray-100 text-lg font-semibold leading-normal">{member.name}</p>
          <p className="text-primary text-sm font-medium leading-normal">{member.relationship}</p>
        </div>
        <div className="shrink-0">
          <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">chevron_right</span>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap pt-2">
        {member.healthStatus.map((status, index) => (
          <StatusPill key={index} metric={status.metric} status={status.status} />
        ))}
      </div>
    </div>
  );
};

export default FamilyMemberCard;
