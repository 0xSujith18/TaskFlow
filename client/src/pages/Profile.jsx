import React from 'react';

const Profile = () => {
  return (
    <div className="w-full max-w-4xl glass-card p-12 text-center rounded-2xl">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-6">
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </div>
      <h2 className="text-4xl font-bold tracking-tight text-white mb-4">User Profile</h2>
      <p className="text-gray-400 text-lg">
        Placeholder view for managing your personal information, settings, and preferences.
      </p>
    </div>
  );
};

export default Profile;
