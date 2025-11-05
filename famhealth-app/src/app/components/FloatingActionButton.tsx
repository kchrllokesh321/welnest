import React from 'react';

const FloatingActionButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-20">
      <button className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg focus:outline-none focus:ring-4 focus:ring-primary/40">
        <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
          add
        </span>
      </button>
    </div>
  );
};

export default FloatingActionButton;
