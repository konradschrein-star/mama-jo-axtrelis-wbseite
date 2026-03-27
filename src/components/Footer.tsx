import React from 'react';
import { RESTAURANT_DATA } from '../constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12 border-b border-gray-800 pb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-brand-ochre mb-4">Mama Jo</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ihr äthiopisches & eritreisches Restaurant in Heilbronn am Trappensee. Wir verbinden die Herzlichkeit Eritreas mit schwäbischer Gemütlichkeit.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-gray-200 uppercase tracking-widest text-xs">Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-brand-ochre transition-colors">Startseite</a></li>
              <li><a href="#menu" className="hover:text-brand-ochre transition-colors">Speisekarte</a></li>
              <li><a href="#about" className="hover:text-brand-ochre transition-colors">Über uns</a></li>
              <li><a href="#contact" className="hover:text-brand-ochre transition-colors">Kontakt</a></li>
              <li><a href="#impressum" className="hover:text-brand-ochre transition-colors">Impressum</a></li>
              <li><a href="#datenschutz" className="hover:text-brand-ochre transition-colors">Datenschutz</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-gray-200 uppercase tracking-widest text-xs">Kontakt</h4>
            <p className="text-sm text-gray-400 mb-2">{RESTAURANT_DATA.address}</p>
            <p className="text-sm text-gray-400 mb-2">
              <a href={`tel:${RESTAURANT_DATA.phone}`} className="hover:text-brand-ochre transition-colors">
                {RESTAURANT_DATA.phone}
              </a>
            </p>
            <p className="text-sm text-gray-400 mt-4">
              <span className="text-gray-500">Öffnungszeiten:</span><br />
              Mo–Sa: 17:00–22:30<br />
              So: 12:00–22:30
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {currentYear} Mama Jo – Äthiopisches Restaurant Heilbronn. Alle Rechte vorbehalten.</p>
          <p className="mt-4 md:mt-0">
            Webdesign von <a href="https://axtrelis.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-ochre transition-colors">Axtrelis.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
