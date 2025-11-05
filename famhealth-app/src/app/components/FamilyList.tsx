'use client';

import React from 'react';
import { familyData } from '../lib/mockData';
import FamilyMemberCard from './FamilyMemberCard';

const FamilyList: React.FC = () => {
  return (
    <div className="flex flex-col gap-5">
      {familyData.map((member, index) => (
        <FamilyMemberCard key={index} member={member} />
      ))}
    </div>
  );
};

export default FamilyList;
