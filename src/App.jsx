import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Section from './components/Section';
import Footer from './components/Footer';
import iphoneImg from './assets/images/iphone.jpg';
import macImg from './assets/images/mac.jpg';

function App() {
  return (
    <div className="App">
      <Nav />
      <Hero />
      <Section 
        title="iPhone" 
        subtitle="Our most advanced mobile OS ever." 
        imageSrc={iphoneImg} 
        ctaText="Learn more" 
        variant="image-right" // Default
      />
      <Section 
        title="Mac" 
        subtitle="Work smarter. Be more creative." 
        imageSrc={macImg} 
        ctaText="Shop Mac" 
        variant="image-left" // Flipped layout
      />
      {/* Add more sections as needed */}
      <Footer />
    </div>
  );
}

export default App;