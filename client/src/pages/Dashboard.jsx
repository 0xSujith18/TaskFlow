import React from 'react';
import Button from '../components/Button';

const Dashboard = () => {
  return (
    <div className="text-center">
      <h1 className="text-6xl sm:text-8xl font-extrabold tracking-tight text-white mb-4">
        Task<span className="text-gradient hover:opacity-80 transition-opacity cursor-default lg:cursor-pointer">Flow</span>
      </h1>
      <Button onClick={() => console.log('Get Started clicked!')}>
        Get Started
      </Button>
    </div>
  );
};

export default Dashboard;
