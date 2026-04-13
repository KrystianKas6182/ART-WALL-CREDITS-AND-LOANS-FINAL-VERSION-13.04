import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, ChevronRight } from 'lucide-react';

interface NavbarProps {
  introComplete?: boolean;
}

export default function Navbar({ introComplete = true }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/70 backdrop-blur-2xl border-b border-gray-200/50 py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col justify-center cursor-pointer w-[150px] h-[40px]">
          {introComplete && (
            <motion.div 
              layoutId="main-logo-container"
              className="flex flex-col justify-center"
            >
              <motion.span 
                layoutId="main-logo-text"
                className={`font-serif text-2xl font-bold tracking-tight leading-none ${isScrolled ? 'text-navy-900' : 'text-navy-900'}`}
              >
                ART-WALL
              </motion.span>
              <motion.span 
                layoutId="main-logo-sub"
                className="text-[0.65rem] font-bold tracking-[0.3em] uppercase text-gold-500 leading-none mt-1"
              >
                Credits & Loans
              </motion.span>
            </motion.div>
          )}
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#products" className="text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors">Oferta</a>
          <a href="#calculator" className="text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors">Kalkulator</a>
          <a href="#testimonials" className="text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors">Opinie</a>
          <a href="#about" className="text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors">O nas</a>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <a 
            href="#apply"
            className="group relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 bg-navy-900 border border-transparent rounded-full hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-900"
          >
            Złóż Wniosek
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-navy-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 py-4 px-6 flex flex-col gap-4">
          <a href="#products" className="text-base font-medium text-navy-800" onClick={() => setMobileMenuOpen(false)}>Oferta</a>
          <a href="#calculator" className="text-base font-medium text-navy-800" onClick={() => setMobileMenuOpen(false)}>Kalkulator</a>
          <a href="#testimonials" className="text-base font-medium text-navy-800" onClick={() => setMobileMenuOpen(false)}>Opinie</a>
          <a href="#about" className="text-base font-medium text-navy-800" onClick={() => setMobileMenuOpen(false)}>O nas</a>
          <a 
            href="#apply"
            className="inline-flex items-center justify-center px-6 py-3 mt-2 text-sm font-semibold text-white bg-navy-900 rounded-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            Złóż Wniosek
          </a>
        </div>
      )}
    </motion.nav>
  );
}
