import React from 'react';
import { Phone, MapPin, Clock, Navigation } from 'lucide-react';
import { RESTAURANT_DATA } from '../constants';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-8">
              Kontakt & Öffnungszeiten
            </h2>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-brand-cream p-3 rounded-xl text-brand-red">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Adresse</h4>
                  <p className="text-gray-600">{RESTAURANT_DATA.address}</p>
                  <p className="text-sm text-gray-500 mt-1">(Im Tennisclub Heilbronn am Trappensee)</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-cream p-3 rounded-xl text-brand-red">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Telefon</h4>
                  <a href={`tel:${RESTAURANT_DATA.phone}`} className="text-brand-red text-xl font-bold hover:underline">
                    {RESTAURANT_DATA.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-cream p-3 rounded-xl text-brand-red">
                  <Clock size={24} />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Öffnungszeiten</h4>
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <table className="w-full text-sm">
                      <tbody>
                        {RESTAURANT_DATA.openingHours.map((item) => (
                          <tr key={item.day} className="border-b border-gray-200 last:border-0">
                            <td className="py-2 font-medium text-gray-700">{item.day}</td>
                            <td className="py-2 text-right text-gray-600">{item.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="text-xs text-brand-green font-bold mt-3 text-center">
                      Kein Ruhetag – Wir sind jeden Tag für Sie da!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href={`tel:${RESTAURANT_DATA.phone}`} className="btn-primary flex-1">
                <Phone className="mr-2" size={20} />
                Jetzt anrufen
              </a>
              <a
                href={RESTAURANT_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1"
              >
                <Navigation className="mr-2" size={20} />
                Route planen
              </a>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-lg relative min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2600.5!2d9.2250!3d49.1355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47982e0d9e8e0001%3A0x1!2sKrumme+Steige+4%2C+74074+Heilbronn!5e0!3m2!1sde!2sde!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mama Jo Restaurant Heilbronn – Standort auf Google Maps"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
