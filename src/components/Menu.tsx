import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category'] | 'all'>('all');

  const categories = [
    { id: 'all', name: 'Alles' },
    { id: 'african', name: 'Afrikanisch' },
    { id: 'german', name: 'Deutsch' },
    { id: 'starter', name: 'Vorspeisen' },
    { id: 'snack', name: 'Snacks' },
    { id: 'salad', name: 'Salate' },
  ];

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-brand-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Unsere Speisekarte
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Entdecken Sie unsere Vielfalt in Heilbronn. Von würzigen äthiopischen Eintöpfen auf Injera bis hin zu knusprigen Schnitzeln.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-brand-red text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-serif font-bold text-gray-900">{item.name}</h3>
                  <span className="text-brand-red font-bold whitespace-nowrap ml-4">{item.price}</span>
                </div>
                {item.description && (
                  <p className="text-gray-600 text-sm mb-4 flex-grow">{item.description}</p>
                )}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {item.tags?.map(tag => (
                    <span key={tag} className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded ${
                      tag === 'Vegan' ? 'bg-green-100 text-green-700' :
                      tag === 'Vegetarisch' ? 'bg-emerald-100 text-emerald-700' :
                      tag === 'Beliebt' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center p-8 bg-white rounded-3xl border border-dashed border-brand-ochre">
          <p className="text-gray-500 italic">
            „Die vollständige Speisekarte ist im Restaurant einsehbar. Alle Gerichte werden frisch für Sie zubereitet. Alle afrikanischen Gerichte werden mit Injera oder Reis serviert."
          </p>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
