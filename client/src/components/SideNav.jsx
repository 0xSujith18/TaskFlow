import React from 'react';
import { NavLink } from 'react-router';

const navItems = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
      </svg>
    ),
  },
  {
    name: 'Projects',
    path: '/projects',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
      </svg>
    ),
  },
  {
    name: 'Team Members',
    path: '/team',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5V18a5 5 0 00-5-5H7a5 5 0 00-5 5v2h5m7-14a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

const SideNav = () => {
  return (
    <aside className="w-64 h-screen bg-surface-dark border-r border-white/5 backdrop-blur-xl flex flex-col transition-all duration-300 z-20 shadow-2xl overflow-y-auto">
      {/* Brand / Title Section */}
      <div className="h-20 flex items-center px-8 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gradient-start to-gradient-end flex items-center justify-center shadow-lg shadow-primary/30 mr-3 shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white mb-0">
          Task<span className="text-gradient">Flow</span>
        </h1>
      </div>

      {/* Modules Section */}
      <nav className="flex-1 px-4 py-8 space-y-2 relative">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group
              ${isActive 
                ? 'bg-primary/20 text-white border border-primary/30 shadow-[0_0_15px_rgba(99,102,241,0.15)]' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
              }
            `}
          >
            {({ isActive }) => (
              <>
                <div className={`${isActive ? 'text-primary' : 'text-gray-500 group-hover:text-gray-300'} transition-colors`}>
                  {item.icon}
                </div>
                <span className="font-medium text-sm">{item.name}</span>
                {isActive && (
                  <div className="absolute right-6 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,1)]" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Info Section */}
      <div className="p-4 border-t border-white/5 bg-white/[0.02]">
        <div className="flex items-center p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
          <div className="relative">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=6366f1,ff4b9c" 
              alt="User profile" 
              className="w-10 h-10 rounded-full bg-surface-light border border-white/10"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#111113] rounded-full"></div>
          </div>
          <div className="ml-3 flex-1 overflow-hidden">
            <h3 className="text-sm font-semibold text-white truncate">Alex Doe</h3>
            <p className="text-xs text-gray-400 truncate group-hover:text-gray-300 transition-colors">alex@taskflow.dev</p>
          </div>
          <svg className="w-5 h-5 text-gray-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </div>
      </div>
    </aside>
  );
};

export default SideNav;
