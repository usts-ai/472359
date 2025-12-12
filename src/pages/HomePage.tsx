import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Locations from '../components/Locations';
import Blog from '../components/Blog';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <Services />
      <Locations />
      <Blog />
      <Footer />
    </div>
  );
};

export default HomePage;
