import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Heart, Users } from 'lucide-react';

const Kitchen = () => {
  return (
    <section id="cuisine" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Unsere Küche – äthiopisch, eritreisch & schwäbisch
          </h2>
          <div className="w-24 h-1 bg-brand-ochre mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-brand-cream p-8 rounded-2xl border-l-8 border-brand-red">
              <div className="flex items-center mb-4">
                <Utensils className="text-brand-red mr-3" size={28} />
                <h3 className="text-2xl font-serif font-bold text-brand-red">Afrikanische Spezialitäten</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Erleben Sie die authentische Küche Ostafrikas in Heilbronn. Unser Herzstück ist das <strong>Injera</strong> – ein gesäuertes Fladenbrot,
                das traditionell als „Teller" und „Besteck" zugleich dient.
              </p>
              <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                <li>• Hamli (Blattspinat)</li>
                <li>• Timtimo (Linsen)</li>
                <li>• Zigni (Rindfleisch)</li>
                <li>• Alitscha (Gemüse)</li>
                <li>• Bamya (Okra)</li>
                <li>• Afrikanische Platte</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border-l-8 border-brand-green">
              <div className="flex items-center mb-4">
                <Heart className="text-brand-green mr-3" size={28} />
                <h3 className="text-2xl font-serif font-bold text-brand-green">Deutsche & Schwäbische Küche</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Für Liebhaber der heimischen Küche bieten wir in Heilbronn bewährte Klassiker und schwäbische Hausmannskost an.
                Frisch zubereitet und in großzügigen Portionen.
              </p>
              <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                <li>• Schnitzel Wiener Art</li>
                <li>• Schweizer Wurstsalat</li>
                <li>• Bunte Salatteller</li>
                <li>• Saftige Burger</li>
                <li>• Flammkuchen</li>
                <li>• Bratwurst & Snacks</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="/images/schnitzel.jpg"
              alt="Schnitzel Wiener Art mit Bratkartoffeln – Deutsche Küche bei Mama Jo Heilbronn"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              width="600"
              height="500"
            />
            <div className="absolute -bottom-6 -left-6 bg-brand-ochre text-white p-6 rounded-2xl shadow-xl hidden lg:block">
              <div className="flex items-center space-x-4">
                <Users size={40} />
                <div>
                  <p className="font-bold text-xl">Ideal zum Teilen</p>
                  <p className="text-sm opacity-90">Unsere Platten für 2–5 Personen</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Kitchen;
