// src/App.js
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CafeFinder from './components/CafeFinder';
import AdditionalSections from './components/AdditionalSections';
import Footer from './components/Footer';
import CoffeeSection from './components/CoffeeSection';

function App() {
  const [searchLocation, setSearchLocation] = useState('');

  const handleHeroSearch = (location) => {
    setSearchLocation(location);
  };

  return (
    <div className="App">
      <Header />
      <Hero onSearch={handleHeroSearch} />
      <CafeFinder initialLocation={searchLocation} />
      <AdditionalSections />
      <CoffeeSection />
      <Footer />
    </div>
  );
}

export default App;
