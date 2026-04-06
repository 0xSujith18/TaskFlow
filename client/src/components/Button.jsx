import React from 'react';

const Button = ({ children, onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 mt-8 font-semibold text-white bg-white/10 border border-white/20 rounded-xl backdrop-blur-md hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-primary/20 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
