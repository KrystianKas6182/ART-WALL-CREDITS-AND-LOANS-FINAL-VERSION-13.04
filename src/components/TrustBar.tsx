import React from 'react';

export default function TrustBar() {
  return (
    <section className="py-10 border-y border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
          Zaufali nam właściciele i prezesi wiodących firm
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <a href="https://www.synthosgroup.com/en/" target="_blank" rel="noopener noreferrer" className="text-2xl font-sans font-black tracking-tight text-navy-900 hover:text-blue-700 transition-colors">
            synthos
          </a>
          <a href="https://marketdino.pl/" target="_blank" rel="noopener noreferrer" className="text-3xl font-sans font-black tracking-tighter text-navy-900 hover:text-red-600 transition-colors">
            Dino
          </a>
          <a href="https://www.cdprojektred.com/pl" target="_blank" rel="noopener noreferrer" className="text-xl font-sans font-black tracking-tighter text-navy-900 hover:text-red-600 transition-colors flex items-center gap-1">
            CD PROJEKT <span className="font-bold text-gray-500">RED</span>
          </a>
          <a href="https://www.drutex.pl/pl/" target="_blank" rel="noopener noreferrer" className="text-2xl font-sans font-black italic tracking-widest text-navy-900 hover:text-orange-500 transition-colors">
            DRUTEX
          </a>
        </div>
      </div>
    </section>
  );
}
