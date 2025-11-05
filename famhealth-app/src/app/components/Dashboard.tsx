import React from 'react';
import Header from './Header';
import FamilyStatusCard from './FamilyStatusCard';
import LiveVitalsCard from './LiveVitalsCard';
import TodaysGoalsCard from './TodaysGoalsCard';
import WhatsNextCard from './WhatsNextCard';

const Dashboard = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden text-text-light dark:text-text-dark bg-gradient-to-b from-[#E6E6FA] to-[#E0F7FA] dark:from-background-dark dark:to-[#121417]">
      <Header />
      <main className="flex flex-col gap-4 p-4">
        <div className="grid grid-cols-2 gap-4">
          <FamilyStatusCard />
          <LiveVitalsCard />
          <TodaysGoalsCard />
          <WhatsNextCard />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
