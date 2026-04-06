import React from 'react';

const SignUp = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-base relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-[#ff4b9c]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md glass-card p-10 text-center rounded-2xl relative z-10">
        <h2 className="text-4xl font-bold tracking-tight text-white mb-2">Join TaskFlow</h2>
        <p className="text-gray-400 text-md mb-8">Create your new team workspace instantly</p>
        
        <div className="flex flex-col items-center gap-4">
           {/* Placeholder Form Area */}
           <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-4 text-gray-500">Full Name</div>
           <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-4 text-gray-500">Email Address</div>
           <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-4 text-gray-500">Password</div>
           <button className="w-full py-3 mt-4 font-bold text-white bg-gradient-to-r from-gradient-start to-gradient-end hover:opacity-90 rounded-xl transition-all shadow-lg shadow-primary/30">
             Create Account
           </button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
