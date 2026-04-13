import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroSequenceProps {
  isActive: boolean;
  hasOpenedOnce: boolean;
  onDismiss: () => void;
}

export default function IntroSequence({ isActive, hasOpenedOnce, onDismiss }: IntroSequenceProps) {
  useEffect(() => {
    if (!isActive) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) {
        onDismiss();
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      const touchEndY = e.touches[0].clientY;
      if (touchStartY - touchEndY > 20) { // Swipe up (scroll down)
        onDismiss();
      }
    };

    const handleClick = () => {
      onDismiss();
    };

    window.addEventListener('wheel', handleWheel);
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('click', handleClick);
    };
  }, [isActive, onDismiss]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div 
          key="intro-screen"
          initial={hasOpenedOnce ? { y: "-100%", opacity: 1 } : { y: 0, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ 
            y: "-100%",
            opacity: 0,
            transition: { duration: 0.35, ease: "easeInOut" } 
          }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 h-[100dvh] w-full z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#B8860B] via-[#D4AF37] to-[#E5E4E2] cursor-pointer shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
        >
          {/* Luxurious Texture Overlay */}
          <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>
          
          {/* Decorative Platinum Lines (Letter Flap illusion) */}
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
          ></motion.div>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
          ></motion.div>

          {/* Logo Container */}
          <motion.div 
            layoutId="main-logo-container"
            className="relative z-10 flex flex-col items-center justify-center w-full px-4"
          >
            <motion.span 
              layoutId="main-logo-text"
              className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none text-navy-900 drop-shadow-xl text-center"
            >
              ART-WALL
            </motion.span>
            <motion.span 
              layoutId="main-logo-sub"
              className="text-xs sm:text-sm md:text-xl font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase text-navy-900/80 leading-none mt-4 md:mt-6 text-center"
            >
              Credits & Loans
            </motion.span>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-navy-900/70">Otwórz zaproszenie</span>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-12 bg-gradient-to-b from-navy-900/70 to-transparent"
            ></motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
