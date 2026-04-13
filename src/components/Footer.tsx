import React from 'react';
import { Facebook, Instagram } from 'lucide-react';
import LeadCaptureForm from './LeadCaptureForm';

export default function Footer() {
  return (
    <footer id="apply" className="bg-navy-900 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Copy */}
          <div className="lg:col-span-5 text-white">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              Gotowy na szybszy rozwój?
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Wypełnij krótki i bezpieczny formularz. Nasz doradca przeanalizuje Twoją sytuację i skontaktuje się z Tobą w ciągu 24 godzin, aby omówić najlepsze opcje finansowania.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <span className="text-gold-500 font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Prześlij dane</h4>
                  <p className="text-sm text-gray-400">Wypełnienie formularza zajmie Ci mniej niż 2 minuty.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <span className="text-gold-500 font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Analiza wniosku</h4>
                  <p className="text-sm text-gray-400">Nasz zespół dokładnie przeanalizuje Twoje potrzeby finansowe.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <span className="text-gold-500 font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Decyzja i warunki</h4>
                  <p className="text-sm text-gray-400">Otrzymasz od nas konkretną propozycję w ciągu 48 godzin.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <LeadCaptureForm />
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="pt-8 mt-8 lg:mt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center md:items-end gap-6">
          <div className="flex flex-col justify-center items-center md:items-start gap-4">
            <div className="flex flex-col justify-center items-center md:items-start">
              <span className="font-serif text-2xl font-bold tracking-tight text-white leading-none">
                ART-WALL
              </span>
              <span className="text-[0.65rem] font-bold tracking-[0.3em] uppercase text-gold-500 leading-none mt-1">
                Credits & Loans
              </span>
            </div>
            
            <p className="text-xs text-gray-500 text-center md:text-left">
              © {new Date().getFullYear()} ART-WALL Credits. Wszelkie prawa zastrzeżone.
            </p>

            <div className="flex items-center gap-4">
              <a href="#" className="text-white hover:text-gold-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-gold-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-gold-500 transition-colors">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.976H5.078z"></path>
                </svg>
              </a>
            </div>
          </div>
          
          <p className="text-xs text-gray-500 text-center md:text-right max-w-xs">
            Udzielenie finansowania zależy od pozytywnej oceny zdolności kredytowej firmy.
          </p>
        </div>
      </div>
    </footer>
  );
}
