import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Differentials from './components/Differentials';
import Reviews from './components/Reviews';
import Locations from './components/Locations';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SocialButton from './components/SocialButton';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <Reviews />
      <Locations />
      <Contact />
      <Footer />
      <SocialButton />
    </div>
  );
}

export default App;