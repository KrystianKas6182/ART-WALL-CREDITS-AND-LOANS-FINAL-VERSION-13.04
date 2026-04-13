import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function InvestmentCalculator() {
  const [capital, setCapital] = useState<number>(5000000);
  const [term, setTerm] = useState<number>(36);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [interestRate, setInterestRate] = useState<number>(0);

  const capitalMin = 500000;
  const capitalMax = 100000000;
  const capitalPercent = ((capital - capitalMin) / (capitalMax - capitalMin)) * 100;

  const termMin = 12;
  const termMax = 120;
  const termPercent = ((term - termMin) / (termMax - termMin)) * 100;

  useEffect(() => {
    // Dummy B2B Logic
    // Base rate 8.5%. Larger capital = slightly lower rate. Longer term = slightly higher rate.
    let rate = 8.5;
    if (capital > 10000000) rate -= 0.5;
    if (capital > 50000000) rate -= 1.0;
    if (term > 60) rate += 0.5;
    if (term > 96) rate += 1.0;
    
    setInterestRate(rate);

    // Standard amortization formula: P * (r(1+r)^n) / ((1+r)^n - 1)
    const principal = capital;
    const monthlyRate = (rate / 100) / 12;
    const numPayments = term;
    
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    setMonthlyPayment(payment);
  }, [capital, term]);

  const formatCurrency = (value: number) => {
    const parts = value.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return parts.join(',') + ' PLN';
  };

  return (
    <section id="calculator" className="py-24 bg-navy-900 text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-bold mb-4 md:mb-6 leading-tight tracking-tight">
              Zaplanuj swoje <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 bg-300% animate-gradient">finansowanie</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 md:mb-10 leading-relaxed max-w-md">
              Skorzystaj z kalkulatora, aby sprawdzić przybliżone koszty. Oferujemy elastyczne zasady spłaty, które dopasujemy do możliwości Twojej firmy.
            </p>
            <ul className="space-y-5 text-base text-gray-300">
              <li className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-gold-500"></div>
                Brak opłat za wcześniejszą spłatę
              </li>
              <li className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-gold-500"></div>
                Możliwość spłaty samych odsetek na początku
              </li>
              <li className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-gold-500"></div>
                Elastyczny harmonogram spłat
              </li>
            </ul>
          </motion.div>

          {/* Right: Calculator UI */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-6 sm:p-8 md:p-12 text-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"
          >
            
            {/* Capital Slider */}
            <div className="mb-12 md:mb-16">
              <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">Potrzebna kwota</label>
              <div className="relative w-full pt-10 pb-2">
                <div 
                  className="absolute top-0 pointer-events-none"
                  style={{ left: `calc(${capitalPercent}% + ${8 - capitalPercent * 0.16}px)` }}
                >
                  <div 
                    className="absolute bottom-2 bg-gold-500 text-navy-900 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg shadow-lg font-serif font-bold text-base sm:text-lg md:text-xl whitespace-nowrap"
                    style={{ transform: `translateX(-${capitalPercent}%)` }}
                  >
                    {formatCurrency(capital)}
                  </div>
                  <div className="absolute bottom-0 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-gold-500"></div>
                </div>
                <input 
                  type="range" 
                  min={capitalMin} 
                  max={capitalMax} 
                  step="500000"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold-500 relative z-10"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                <span>500 tys. PLN</span>
                <span>100 mln PLN</span>
              </div>
            </div>

            {/* Term Slider */}
            <div className="mb-12 md:mb-16">
              <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">Czas spłaty</label>
              <div className="relative w-full pt-10 pb-2">
                <div 
                  className="absolute top-0 pointer-events-none"
                  style={{ left: `calc(${termPercent}% + ${8 - termPercent * 0.16}px)` }}
                >
                  <div 
                    className="absolute bottom-2 bg-gold-500 text-navy-900 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg shadow-lg font-serif font-bold text-base sm:text-lg md:text-xl whitespace-nowrap"
                    style={{ transform: `translateX(-${termPercent}%)` }}
                  >
                    {term} <span className="text-sm sm:text-base font-sans font-medium">miesięcy</span>
                  </div>
                  <div className="absolute bottom-0 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-gold-500"></div>
                </div>
                <input 
                  type="range" 
                  min={termMin} 
                  max={termMax} 
                  step="12"
                  value={term}
                  onChange={(e) => setTerm(Number(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold-500 relative z-10"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                <span>12 mies.</span>
                <span>120 mies.</span>
              </div>
            </div>

            {/* Results */}
            <div className="bg-white/10 rounded-2xl p-6 md:p-8 border border-white/10 backdrop-blur-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Szacowane oprocentowanie</div>
                  <div className="text-2xl md:text-3xl font-bold text-white">{interestRate.toFixed(2)}%</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Szacowana rata miesięczna</div>
                  <div className="text-2xl md:text-3xl font-bold text-gold-400">{formatCurrency(monthlyPayment)}</div>
                </div>
              </div>
              <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-white/10">
                <a 
                  href="#apply"
                  className="block w-full py-4 text-center text-sm font-semibold text-navy-900 bg-gold-500 rounded-xl hover:bg-gold-400 transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  Złóż darmowy wniosek
                </a>
                <p className="text-center text-xs text-gray-500 mt-4">
                  *Powyższe wyliczenia są jedynie przykładem i nie stanowią wiążącej oferty handlowej.
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
