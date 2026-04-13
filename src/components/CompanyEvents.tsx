import React from 'react';
import { motion } from 'motion/react';
import { Shield, Cpu, Leaf, Truck, TrendingUp, MapPin } from 'lucide-react';

export default function CompanyEvents() {
  const events = [
    {
      date: "Kwiecień 2026",
      title: "Rekordowe finansowanie w sektorze AI",
      description: "Udzielenie strategicznej linii kredytowej o wartości 36 mln PLN dla europejskiego lidera branży machine learning na rozwój infrastruktury serwerowej i ekspansję.",
      icon: <Cpu className="w-5 h-5 text-gold-500" />,
      location: "Warszawa / Londyn",
      type: "Inwestycja",
      image: "https://picsum.photos/seed/aiconference/800/500"
    },
    {
      date: "Marzec 2026",
      title: "Szczyt Bezpieczeństwa Finansowego",
      description: "Nasi analitycy i zarząd wzięli udział w zamkniętym szkoleniu w Zurychu, skupiającym się na zarządzaniu ryzykiem i ochronie kapitału w dobie aktualnych zawirowań makroekonomicznych.",
      icon: <Shield className="w-5 h-5 text-gold-500" />,
      location: "Zurych, Szwajcaria",
      type: "Szkolenie",
      image: "https://picsum.photos/seed/zurichbank/800/500"
    },
    {
      date: "Luty 2026",
      title: "Fundusz Zielonej Transformacji (ESG)",
      description: "W odpowiedzi na globalne trendy, uruchomiliśmy dedykowaną pulę 150 mln PLN na preferencyjne finansowanie firm przechodzących na odnawialne źródła energii i optymalizację śladu węglowego.",
      icon: <Leaf className="w-5 h-5 text-gold-500" />,
      location: "Inicjatywa Globalna",
      type: "Nowy Produkt",
      image: "https://picsum.photos/seed/greenbuilding/800/500"
    },
    {
      date: "Styczeń 2026",
      title: "Modernizacja europejskiej logistyki",
      description: "Sfinansowanie zakupu nowoczesnej, zeroemisyjnej floty dla międzynarodowego przewoźnika. Łączna kwota naszego zaangażowania wyniosła 25.5 mln PLN.",
      icon: <Truck className="w-5 h-5 text-gold-500" />,
      location: "Berlin / Frankfurt",
      type: "Inwestycja",
      image: "https://picsum.photos/seed/modernlogistics/800/500"
    },
    {
      date: "Grudzień 2025",
      title: "Przekroczenie 600 mln PLN w portfelu",
      description: "Zamknęliśmy rok rekordowym wynikiem, wspierając rozwój ponad 150 dużych przedsiębiorstw i umacniając pozycję lidera w sektorze alternatywnego finansowania B2B.",
      icon: <TrendingUp className="w-5 h-5 text-gold-500" />,
      location: "Warszawa, Polska",
      type: "Kamień Milowy",
      image: "https://picsum.photos/seed/financialdistrict/800/500"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-light-100/50 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-6 tracking-tight">
            Wydarzenia i inwestycje
          </h2>
          <p className="text-lg md:text-xl text-navy-700">
            Zobacz, jak aktywnie wspieramy rynek i rozwijamy nasze kompetencje, aby dostarczać najbezpieczniejsze rozwiązania finansowe.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent md:-translate-x-1/2"></div>

          {events.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex items-center justify-between md:justify-normal group mb-8 md:mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-[20px] md:left-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center justify-center -translate-x-1/2 z-10 group-hover:border-gold-500 group-hover:scale-110 transition-all duration-700 ease-out">
                <div className="scale-75 md:scale-100">
                  {event.icon}
                </div>
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-[calc(50%-4rem)] pl-14 md:pl-0 ${
                index % 2 === 0 ? 'md:pr-0 md:pl-16' : 'md:pr-16'
              }`}>
                <div className="bg-light-50/80 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-700 ease-out relative overflow-hidden flex flex-col">
                  {/* Subtle gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/0 to-gold-500/0 group-hover:from-gold-500/5 group-hover:to-transparent transition-colors duration-700 pointer-events-none z-20"></div>
                  
                  {/* Image Section */}
                  <div className="w-full h-40 sm:h-48 md:h-56 mb-4 md:mb-6 rounded-xl md:rounded-2xl overflow-hidden relative">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-navy-900/10 to-transparent"></div>
                    
                    {/* Tags overlaying image */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-white bg-navy-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                        {event.date}
                      </span>
                      <span className="text-xs font-semibold text-navy-900 uppercase tracking-wider bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-white/20">
                        {event.type}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 flex-grow flex flex-col">
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-navy-900 mb-2 md:mb-3 tracking-tight">{event.title}</h3>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4 md:mb-6 flex-grow">
                      {event.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-gray-500 mt-auto pt-3 md:pt-4 border-t border-gray-100">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {event.location}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
