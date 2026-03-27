import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Was unsere Gäste sagen
          </h2>
          <div className="flex items-center justify-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-400 fill-current" size={24} />
            ))}
            <span className="ml-2 text-xl font-bold text-gray-700">4.7 / 5</span>
          </div>
          <p className="text-gray-600">Basierend auf Google Bewertungen</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm relative">
              <Quote className="absolute top-6 right-8 text-brand-ochre/20" size={48} />
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={16} />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-gray-900">{review.name}</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href={`tel:+497131179797`}
            className="btn-primary"
          >
            Jetzt Tisch reservieren
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
