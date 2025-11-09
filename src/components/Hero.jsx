import React from 'react';
import Button from './Button';
import heroBg from '../assets/images/hero-bg.jpg'; // Import hero image

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gray-100 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/20" /> {/* Dark overlay for text readability */}
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-6xl md:text-7xl font-bold mb-6">iPhone 16 Pro</h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">Supercharged by Apple Intelligence.</p>
        <div className="space-x-4">
          <Button variant="primary">Shop iPhone 16 Pro</Button>
          <Button variant="secondary">Learn more</Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;