import React from 'react';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-base relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-[#ff4b9c]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md glass-card p-10 text-center rounded-2xl relative z-10 hidden-border">
        <h2 className="text-4xl font-bold tracking-tight text-white mb-2">Welcome Back</h2>
        <p className="text-gray-400 text-md mb-8">Sign in to your TaskFlow account</p>
        
        <div className="flex flex-col items-center gap-4">
           {/* Placeholder Form Area */}
           <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-4 text-gray-500">Email Address</div>
           <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-4 text-gray-500">Password</div>
           <button className="w-full py-3 mt-4 font-bold text-white bg-primary hover:bg-primary-hover rounded-xl transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)]">
             Log In
           </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
