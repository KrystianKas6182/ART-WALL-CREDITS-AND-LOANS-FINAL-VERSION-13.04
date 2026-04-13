import React from 'react';
import { motion } from 'motion/react';
import { Quote, MapPin } from 'lucide-react';

export default function SocialProof() {
  const testimonials = [
    {
      quote: "Gdy planowaliśmy przejęcie innej firmy, tradycyjne banki kazały nam czekać 3 miesiące na samą decyzję. ART-WALL Credits przedstawił ofertę na 4.5 mln PLN w 48 godzin, a środki otrzymaliśmy po 9 dniach. Dzięki temu błyskawicznie sfinalizowaliśmy zakup i podwoiliśmy nasz udział w rynku.",
      author: "Matt Greenwood",
      title: "Dyrektor Finansowy, Nexus Logistics",
      location: "Londyn, Anglia",
      metric: "Finansowanie zakupu firmy: 4.5 mln PLN"
    },
    {
      quote: "Dzięki tym środkom mogliśmy kupić nowe maszyny i zwiększyć produkcję, nie oddając przy tym ani kawałka naszej firmy nowym inwestorom. Zespół ART-WALL doskonale rozumie, jak szybko rosną firmy technologiczne – znacznie lepiej niż zwykłe banki.",
      author: "David Müller",
      title: "Prezes, Vertex Robotics",
      location: "Zurych, Szwajcaria",
      metric: "Środki na inwestycje: 14.85 mln PLN"
    },
    {
      quote: "Potrzebowaliśmy elastycznego dostępu do gotówki, aby opłacać bieżące rachunki w oczekiwaniu na duże przelewy od klientów. ART-WALL przyznał nam limit 7.5 mln PLN, który rośnie razem z naszymi przychodami. To najlepsza i najprostsza oferta finansowania, jaką widziałem przez 20 lat w biznesie.",
      author: "Marcus Widegreen",
      title: "Założyciel i Prezes, Omnilith Software",
      location: "Kopenhaga, Dania",
      metric: "Stały dostęp do gotówki: 7.5 mln PLN"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-light-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-6 tracking-tight">
            Napędzamy rozwój liderów branży
          </h2>
          <p className="text-lg md:text-xl text-navy-700">
            Zobacz, jak właściciele i prezesi firm wykorzystują nasz kapitał, aby szybko i bezpiecznie skalować swój biznes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-700 ease-out relative flex flex-col"
            >
              <Quote className="w-10 h-10 text-gold-500/20 absolute top-8 left-8" />
              <div className="relative z-10 flex-grow flex flex-col">
                <div className="mb-6 inline-block px-4 py-2 bg-light-50 border border-gray-100 rounded-full text-xs font-semibold text-navy-900 self-start">
                  {testimonial.metric}
                </div>
                <p className="text-gray-600 leading-relaxed mb-8 italic flex-grow">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-light-100 border border-gray-200 flex items-center justify-center text-navy-900 font-bold font-serif shrink-0">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-navy-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-500 mb-1">{testimonial.title}</div>
                    <div className="flex items-center text-xs text-gray-400 font-medium">
                      <MapPin className="w-3 h-3 mr-1 text-gold-500" />
                      {testimonial.location}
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
