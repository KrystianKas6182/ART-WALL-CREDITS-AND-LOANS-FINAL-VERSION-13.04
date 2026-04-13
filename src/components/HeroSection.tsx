import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, TrendingUp } from 'lucide-react';

interface HeroSectionProps {
  introComplete?: boolean;
}

export default function HeroSection({ introComplete = true }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.3, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-light-50 flex items-center">
      {/* Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform, opacity" }}
        className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-gold-500/10 rounded-full blur-[100px] pointer-events-none"
      ></motion.div>
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ willChange: "transform, opacity" }}
        className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-navy-900/10 rounded-full blur-[100px] pointer-events-none"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={introComplete ? "visible" : "hidden"}
            className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/5 border border-navy-900/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-gold-500"></span>
              <span className="text-xs font-semibold uppercase tracking-wider text-navy-900">Finansowanie dla Firm</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-navy-900 leading-[1.1] tracking-tighter mb-6">
              Rozwijaj firmę bez <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 bg-300% animate-gradient">oddawania udziałów.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-base sm:text-lg md:text-xl text-navy-700 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Duże pożyczki i limity kredytowe dla firm, które chcą szybko rosnąć. Pieniądze na koncie w kilka dni – bez oddawania udziałów i utraty kontroli nad biznesem.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#apply"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 bg-navy-900 border border-transparent rounded-full hover:bg-navy-800 hover:shadow-lg hover:-translate-y-0.5"
              >
                Sprawdź swoje możliwości
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a 
                href="#calculator"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-navy-900 transition-all duration-200 bg-white border border-gray-200 rounded-full hover:bg-gray-50 hover:border-gray-300"
              >
                Oblicz koszty
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-sm font-medium text-navy-700">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-gold-500" />
                <span>Bezpieczeństwo bankowe</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-gold-500" />
                <span>Szybka decyzja</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Abstract UI Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98, rotate: 1, y: 20, filter: 'blur(4px)' }}
            animate={introComplete ? { opacity: 1, scale: 1, rotate: 0, y: 0, filter: 'blur(0px)' } : { opacity: 0, scale: 0.98, rotate: 1, y: 20, filter: 'blur(4px)' }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-900 to-navy-800 rounded-[2.5rem] transform rotate-3 scale-105 opacity-10 blur-2xl"></div>
              <div className="relative bg-white/80 backdrop-blur-2xl border border-white/40 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] p-8 overflow-hidden">
              {/* Decorative top bar */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Dostępne Środki</div>
                  <div className="text-3xl font-serif font-bold text-navy-900">50.000.000,00 PLN</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-light-50 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-gold-500" />
                </div>
              </div>

              {/* Mock Graph */}
              <div className="space-y-4 mb-8">
                <div className="flex items-end gap-2 h-32">
                  {[40, 70, 45, 90, 65, 100, 85].map((height, i) => (
                    <div key={i} className="flex-1 bg-light-100 rounded-t-sm relative group">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 1, delay: 0.6 + (i * 0.1), ease: "easeOut" }}
                        className={`absolute bottom-0 w-full rounded-t-sm ${i === 5 ? 'bg-gold-500' : 'bg-navy-900'}`}
                      ></motion.div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-400 font-medium">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                </div>
              </div>

              {/* Mock Action */}
              <div className="bg-white/60 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between border border-white/50 shadow-sm">
                <div>
                  <div className="text-sm font-semibold text-navy-900">Wypłata środków</div>
                  <div className="text-xs text-gray-500">Decyzja w 24 godziny</div>
                </div>
                <div className="px-5 py-2.5 bg-navy-900 text-white text-xs font-semibold rounded-full shadow-md">
                  Zleć przelew
                </div>
              </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
