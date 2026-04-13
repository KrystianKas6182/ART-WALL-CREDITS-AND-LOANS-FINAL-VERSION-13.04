import React from 'react';
import { motion } from 'motion/react';
import { Zap, PieChart, Users } from 'lucide-react';

export default function ValueProps() {
  const props = [
    {
      icon: <Zap className="w-8 h-8 text-gold-500" />,
      title: "Szybki proces",
      description: "Dzięki nowoczesnej technologii analizujemy wnioski i wypłacamy środki znacznie szybciej niż tradycyjne banki."
    },
    {
      icon: <PieChart className="w-8 h-8 text-gold-500" />,
      title: "Zatrzymaj swoje udziały",
      description: "Rozwijaj firmę, kupuj sprzęt lub przejmuj konkurencję bez oddawania udziałów. Zachowujesz pełną kontrolę nad swoim biznesem."
    },
    {
      icon: <Users className="w-8 h-8 text-gold-500" />,
      title: "Osobisty doradca",
      description: "Każdy klient otrzymuje wsparcie doświadczonego eksperta, który dopasuje finansowanie do aktualnych potrzeb firmy."
    }
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-6 tracking-tight">
            Nowoczesne finansowanie dla Twojej firmy
          </h2>
          <p className="text-lg md:text-xl text-navy-700">
            Zapewniamy kapitał na rozwój, działając na prostych i przejrzystych zasadach.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {props.map((prop, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group p-8 md:p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-700 ease-out"
            >
              <div className="w-16 h-16 rounded-2xl bg-light-50 border border-gray-100 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-navy-900 group-hover:border-navy-900 transition-all duration-500">
                <div className="text-gold-500 group-hover:text-white transition-colors duration-500">
                  {prop.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-4 tracking-tight">{prop.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
