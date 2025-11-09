import React from 'react';
import appleLogo from '../assets/images/apple-logo.png'; // Import logo

const Nav = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={appleLogo} alt="Apple Logo" className="h-8 w-auto" />
          </div>
          
          {/* Menu Links */}
          <div className="hidden md:flex space-x-8">
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">Store</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">Mac</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">iPad</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">iPhone</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">Watch</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">AirPods</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">TV & Home</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">Entertainment</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">Accessories</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">Support</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-black">Search</a> {/* Placeholder for search */}
          </div>
          
          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-black">🔍</button> {/* Search icon */}
            <button className="p-2 text-gray-700 hover:text-black">🛒</button> {/* Bag icon */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;