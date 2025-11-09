import React from 'react';
import Button from './Button';
import iphoneImg from '../assets/images/iphone.jpg'; // Example import
import macImg from '../assets/images/mac.jpg';

const Section = ({ title, subtitle, imageSrc, ctaText, variant }) => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className={`grid ${variant === 'image-left' ? 'md:grid-cols-2' : 'md:grid-cols-2 md:grid-flow-col-dense'} items-center gap-12`}>
        {/* Text Column */}
        <div className="order-2 md:order-1">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">{title}</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-lg">{subtitle}</p>
          <Button variant="primary">{ctaText}</Button>
        </div>
        
        {/* Image Column */}
        <div className={`order-1 md:order-2 ${variant === 'image-left' ? 'md:order-2' : 'md:order-1'}`}>
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-96 object-cover rounded-lg shadow-lg" 
          />
        </div>
      </div>
    </section>
  );
};

// Usage example in App.jsx (we'll export for reuse)
export default Section;