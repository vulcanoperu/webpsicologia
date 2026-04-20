import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Specialties from '../components/Specialties';
import PatientServices from '../components/PatientServices';
import SocialProof from '../components/SocialProof';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <main className="animate-fade-in-up">
      <Hero />
      <About />
      <Specialties />
      <PatientServices />
      <SocialProof />
      <Contact />
    </main>
  );
};

export default Home;
