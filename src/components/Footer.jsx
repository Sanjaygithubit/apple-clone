import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-4 md:grid-cols-8 gap-8 text-sm">
        {/* Column 1: Shop & Discover */}
        <div>
          <h3 className="font-semibold mb-4">Shop and Discover</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Store</a></li>
            <li><a href="#" className="hover:underline">Mac</a></li>
            <li><a href="#" className="hover:underline">iPad</a></li>
            {/* Add more as needed */}
          </ul>
        </div>
        
        {/* Repeat for other columns: Services, Apple Store, etc. */}
        <div>
          <h3 className="font-semibold mb-4">Services</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Apple Music</a></li>
            <li><a href="#" className="hover:underline">Apple TV+</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold mb-4">Apple Store</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Find a Store</a></li>
            <li><a href="#" className="hover:underline">Genius Bar</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold mb-4">Support</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Support</a></li>
            <li><a href="#" className="hover:underline">AppleCare+</a></li>
          </ul>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-400">
        <p>&copy; 2025 Apple Inc. All rights reserved. | Privacy Policy | Terms of Use</p>
      </div>
    </footer>
  );
};

export default Footer;