import React from 'react';

const Projects = () => {
  return (
    <div className="w-full max-w-4xl glass-card p-12 text-center rounded-2xl">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mb-6">
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
        </svg>
      </div>
      <h2 className="text-4xl font-bold tracking-tight text-white mb-4">Your Projects</h2>
      <p className="text-gray-400 text-lg">
        Manage all your active boards, sprints, and task logs efficiently here. Keep pushing forward!
      </p>
    </div>
  );
};

export default Projects;
