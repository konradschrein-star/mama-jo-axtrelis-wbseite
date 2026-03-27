import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const benefits = [
    'Herzliche Gastgeberin aus Eritrea',
    'Authentische ostafrikanische Rezepte',
    'Große Portionen zum fairen Preis',
    'Gemütliches Ambiente am Trappensee in Heilbronn',
    'Vielfältige vegane & vegetarische Optionen',
    'Täglich geöffnet – kein Ruhetag',
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Über Mama Jo – äthiopische Gastfreundschaft in Heilbronn
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Seit 2019 führt die Inhaberin das Restaurant Mama Jo im Tennisclub Heilbronn am Trappensee.
                Ihre Wurzeln liegen in Eritrea, und diese Leidenschaft für ihre Heimat schmeckt man in jedem Gericht.
              </p>
              <p>
                Bei uns sollen Gäste die ostafrikanische Küche authentisch erleben. Das bedeutet oft:
                Gemeinsam von einer großen Platte essen und das Injera-Fladenbrot statt Besteck nutzen.
                Es ist ein Erlebnis, das Menschen verbindet.
              </p>
              <p>
                Gleichzeitig bieten wir deutsche Klassiker an, damit sich jeder Gast bei uns in Heilbronn wohlfühlt –
                egal ob man das Abenteuer sucht oder vertraute Heimatküche genießt.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-1 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-ochre flex-shrink-0" size={20} />
                  <span className="font-medium text-gray-800">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/innenraum.png"
                alt="Mama Jo Restaurant Innenraum – elegante Tische am Trappensee Heilbronn"
                className="rounded-2xl h-64 w-full object-cover shadow-lg"
                width="400"
                height="256"
              />
              <img
                src="/images/raeumlichkeiten.jpg"
                alt="Gemütliche Räumlichkeiten mit afrikanischer Dekoration bei Mama Jo Heilbronn"
                className="rounded-2xl h-64 w-full object-cover shadow-lg mt-8"
                width="400"
                height="256"
              />
              <img
                src="/images/schnitzel.jpg"
                alt="Schnitzel Wiener Art mit Bratkartoffeln – Deutsche Küche Mama Jo Heilbronn"
                className="rounded-2xl h-64 w-full object-cover shadow-lg -mt-8"
                width="400"
                height="256"
              />
              <img
                src="/images/bier.jpg"
                alt="Frisch gezapftes Haller Löwenbräu Bier bei Mama Jo Restaurant Heilbronn"
                className="rounded-2xl h-64 w-full object-cover shadow-lg"
                width="400"
                height="256"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-ochre/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
