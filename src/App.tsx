/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import ProblemSolution from './components/ProblemSolution';
import ValueProps from './components/ValueProps';
import InvestmentCalculator from './components/InvestmentCalculator';
import SocialProof from './components/SocialProof';
import CompanyEvents from './components/CompanyEvents';
import Footer from './components/Footer';
import IntroSequence from './components/IntroSequence';

export default function App() {
  const [introActive, setIntroActive] = useState(true);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);

  // Prevent scrolling before intro is complete
  useEffect(() => {
    if (introActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [introActive]);

  // Reactivate intro when scrolling to the very top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= 10 && !introActive && hasOpenedOnce) {
        setIntroActive(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [introActive, hasOpenedOnce]);

  const handleIntroDismiss = () => {
    setIntroActive(false);
    setHasOpenedOnce(true);
  };

  return (
    <div className="min-h-screen bg-light-50 font-sans text-navy-900 selection:bg-gold-500/30">
      <IntroSequence 
        isActive={introActive} 
        hasOpenedOnce={hasOpenedOnce}
        onDismiss={handleIntroDismiss} 
      />
      <Navbar introComplete={!introActive} />
      <main>
        <HeroSection introComplete={hasOpenedOnce} />
        <TrustBar />
        <ProblemSolution />
        <ValueProps />
        <SocialProof />
        <CompanyEvents />
        <InvestmentCalculator />
      </main>
      <Footer />
    </div>
  );
}
