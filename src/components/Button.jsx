import React from 'react';

const Button = ({ children, variant = 'primary', ...props }) => {
  const baseStyles = 'font-semibold py-3 px-6 rounded-full transition-colors duration-200 inline-block';
  const variants = {
    primary: 'bg-black text-white hover:bg-gray-800', // Black button like "Shop"
    secondary: 'border border-black text-black hover:bg-black hover:text-white', // Outlined button
  };

  return (
    <button className={`${baseStyles} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
};

export default Button;