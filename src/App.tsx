import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';

import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Journey from './components/Journey';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-violet-200 selection:text-violet-900">
      <Navbar />
      <Hero />
      <Projects/>
      <Skills />
      <Journey />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;