import React from 'react';

const TopAppBar: React.FC = () => {
  return (
    <div className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 pb-3 backdrop-blur-sm justify-between">
      <div className="flex size-12 shrink-0 items-center">
        <span className="material-symbols-outlined text-gray-800 dark:text-gray-200" style={{ fontSize: '28px' }}>
          menu
        </span>
      </div>
      <h1 className="text-gray-900 dark:text-gray-100 text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
        My Family
      </h1>
      <div className="flex w-12 items-center justify-end">
        <button className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-gray-800 dark:text-gray-200">
          <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>
            notifications
          </span>
        </button>
      </div>
    </div>
  );
};

export default TopAppBar;
