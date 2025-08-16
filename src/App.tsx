import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import WhyFail from './components/WhyFail';
import Solution from './components/Solution';
import BiometricContracts from './components/BiometricContracts';
import NoPasswords from './components/NoPasswords';
import Ecosystem from './components/Ecosystem';
import DynamicCard from './components/DynamicCard';
import Technology from './components/Technology';
import Comparison from './components/Comparison';
import Roadmap from './components/Roadmap';
import Purpose from './components/Purpose';
import BusinessForms from './components/BusinessForms';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <Hero />
      <Problem />
      <WhyFail />
      <Solution />
      <BiometricContracts />
      <NoPasswords />
      <Ecosystem />
      <DynamicCard />
      <Technology />
      <Comparison />
      <Roadmap />
      <Purpose />
      <BusinessForms />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;