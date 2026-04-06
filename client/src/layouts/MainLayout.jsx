import React from 'react';
import { Outlet } from 'react-router';
import SideNav from '../components/SideNav';

const MainLayout = () => {
  return (
    <div className="flex h-screen w-full relative overflow-hidden bg-base">
      {/* Sidebar Navigation */}
      <SideNav />

      {/* Main Container */}
      <main className="flex-1 relative flex flex-col items-center justify-center p-6 sm:p-12 z-10 overflow-y-auto">
        {/* Decorative Blur Orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff4b9c]/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Routed Content Injection */}
        <div className="w-full h-full relative z-10 flex flex-col items-center justify-center">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
