import React from 'react';
import { motion } from 'motion/react';
import { XCircle, CheckCircle2 } from 'lucide-react';

export default function ProblemSolution() {
  return (
    <section className="py-24 bg-light-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-6 tracking-tight">
            Tradycyjne banki Cię spowalniają
          </h2>
          <p className="text-lg md:text-xl text-navy-700">
            Zwykłe banki często nie nadążają za nowoczesnym biznesem. Dlatego stworzyliśmy finansowanie od nowa – szybsze, prostsze i bez zbędnej biurokracji.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-navy-900">Tradycyjne banki</h3>
            </div>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-navy-900 mb-1">Miesiące czekania na decyzję</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Góry dokumentów, przeciągające się procedury i biurokracja, która skutecznie hamuje Twój rozwój.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-navy-900 mb-1">Sztywne zasady i umowy</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Surowe wymagania i ograniczenia, które wiążą Ci ręce i utrudniają codzienne prowadzenie biznesu.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-navy-900 mb-1">Zabezpieczenie majątkiem prywatnym</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Banki często wymagają ryzykowania własnym domem czy oszczędnościami, nawet gdy Twoja firma świetnie zarabia.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="bg-navy-900 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Decorative background */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-gold-500/20 rounded-full blur-[80px]"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">ART-WALL Credits</h3>
              </div>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Szybka decyzja i wypłata</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">Dzięki nowoczesnej technologii otrzymasz ofertę w 48 godzin, a pieniądze trafią na Twoje konto w kilka dni.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Warunki przyjazne przedsiębiorcom</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">Kapitał bez oddawania udziałów, z elastycznym harmonogramem spłat dopasowanym do Twoich przychodów.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Brak ryzyka osobistego</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">Oceniamy wyłącznie kondycję Twojej firmy. Nie wymagamy zabezpieczeń na Twoim prywatnym majątku.</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
