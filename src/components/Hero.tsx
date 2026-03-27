import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, ChevronDown } from 'lucide-react';
import { RESTAURANT_DATA } from '../constants';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/afrikanische-platte.jpg"
          alt="Afrikanische Platte mit Injera – Mama Jo Äthiopisches Restaurant Heilbronn"
          className="w-full h-full object-cover"
          width="1200"
          height="800"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-6 md:pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-serif font-bold mb-4 md:mb-6 leading-tight">
            Mama Jo – Äthiopisches Restaurant in Heilbronn
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-6 md:mb-10 max-w-2xl mx-auto leading-relaxed">
            Ostafrikanische Spezialitäten mit Injera & schwäbische Hausmannskost am Trappensee.
            Familiäre Atmosphäre und authentischer Genuss.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#menu" className="btn-primary w-full sm:w-auto">
              Speisekarte ansehen
            </a>
            <a href={`tel:${RESTAURANT_DATA.phone}`} className="btn-secondary w-full sm:w-auto !text-white !border-white hover:!bg-white hover:!text-brand-red">
              <Phone className="mr-2" size={20} />
              Jetzt anrufen
            </a>
          </div>

          <div className="mt-6 md:mt-8 text-white/80 text-sm flex items-center justify-center gap-4">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Vegetarisch & Vegan
            </span>
            <span className="flex items-center">
              <MapPin size={16} className="mr-1" />
              Heilbronn am Trappensee
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <a href="#cuisine">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
