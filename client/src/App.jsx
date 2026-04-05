import React from 'react';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-base">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff4b9c]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center">
        <h1 className="text-6xl sm:text-8xl font-extrabold tracking-tight text-white mb-4">
          Task<span className="text-gradient hover:opacity-80 transition-opacity cursor-default lg:cursor-pointer">Flow</span>
        </h1>
      </main>
    </div>
  );
}

export default App;
