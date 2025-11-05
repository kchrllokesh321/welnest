import React from 'react';

const Welcome = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark gradient-bg">
      <div className="flex flex-col justify-between items-center h-screen p-6">
        <div className="flex-grow flex items-center justify-center w-full">
          <div className="w-full max-w-sm">
            <img
              alt="An abstract animation showing data points from different family members converging into a central hub, symbolizing unified health data."
              className="w-full h-auto"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDXuOnzZy9xH-59vnWWCMJHGQi9Lmn1-BN7KtvpFtfxPsZR7cufFocGReDW52VVDZk3PqMyIF1LD3NNGJugWXYn0DhqqbfHlTN8Z6O-RxbABvPSXkYCbCeJh5vLgNUlkDt28_pf3wea0YkVAdvJonRQ6OURcR_-Ut_P9U2bJfjoLbmHfAkFAkQoCYriq3vR_wzfQaPJl9rgROeyaVawdf0fUa50o9VFFSyRcNbUo-e0kAp9r3YSXzTLqfclgxAg0r8g4x2-A2WPhw"
            />
          </div>
        </div>
        <div className="w-full max-w-md pb-4">
          <h1 className="text-[#0d1b19] dark:text-gray-100 tracking-tight text-[32px] font-bold leading-tight px-4 text-center pb-3">
            Welcome to FamHealth
          </h1>
          <p className="text-slate-800 dark:text-gray-300 text-base font-normal leading-normal pb-3 px-4 text-center">
            Your family's health, all in one place.
          </p>
          <div className="flex px-4 py-3">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-[#4DB6AC] text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg">
              <span className="truncate">Get Started</span>
            </button>
          </div>
          <p className="text-slate-600 dark:text-gray-400 text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline">
            Already have an account? Sign In
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
