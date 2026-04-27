import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import Summary from './components/Sections/Summary';
import Stats from './components/Sections/Stats';
import Diagnosis from './components/Sections/Diagnosis';
import ComparativeAnalysis from './components/Sections/ComparativeAnalysis';
import Interviews from './components/Sections/Interviews';
import Proposal from './components/Sections/Proposal';
import Quote from './components/Sections/Quote';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-text-primary selection:bg-accent/30 flex justify-center">
        <div className="w-full max-w-[1400px] flex flex-col md:flex-row relative bg-background border-x border-[#E5E5E5] min-h-screen">
          <Navbar />
          
          <main className="flex-1 min-w-0 border-l-0 md:border-l border-[#E5E5E5] pb-16">
            <Hero />
            <Summary />
            <Stats />
            <Interviews />
            <Quote />
            <Diagnosis />
            <ComparativeAnalysis />
            <Proposal />
            <Footer />
          </main>
        </div>
      </div>
    </LanguageProvider>
  );
}

export default App;
