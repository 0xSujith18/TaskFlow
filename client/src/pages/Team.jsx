import React from 'react';

const Team = () => {
  return (
    <div className="w-full max-w-4xl glass-card p-12 text-center rounded-2xl">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mb-6">
        <svg className="w-8 h-8 text-gradient-start" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5V18a5 5 0 00-5-5H7a5 5 0 00-5 5v2h5m7-14a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      </div>
      <h2 className="text-4xl font-bold tracking-tight text-white mb-4">Team Members</h2>
      <p className="text-gray-400 text-lg">
        Collaborate with your awesome teammates to ship high-quality features asynchronously.
      </p>
    </div>
  );
};

export default Team;
