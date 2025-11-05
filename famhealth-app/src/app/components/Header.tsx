import React from 'react';

const Header = () => {
  return (
    <div className="flex flex-col gap-2 p-4 pb-2">
      <div className="flex items-center h-12 justify-between">
        <div className="text-text-light dark:text-text-dark flex size-12 shrink-0 items-center">
          <span className="material-symbols-outlined">wb_sunny</span>
        </div>
        <p className="text-primary text-base font-bold leading-normal tracking-[0.015em] shrink-0">
          Tuesday, 28 May
        </p>
      </div>
      <p className="tracking-light text-[28px] font-bold leading-tight">
        Good Morning, Lokesh 👋
      </p>
    </div>
  );
};

export default Header;
