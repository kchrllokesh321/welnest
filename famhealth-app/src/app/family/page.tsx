import React from 'react';
import TopAppBar from '../components/TopAppBar';
import FamilyList from '../components/FamilyList';
import FloatingActionButton from '../components/FloatingActionButton';

const FamilyPage: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <TopAppBar />
      <main className="flex-1 px-4 pt-2 pb-24">
        <FamilyList />
      </main>
      <FloatingActionButton />
    </div>
  );
};

export default FamilyPage;
