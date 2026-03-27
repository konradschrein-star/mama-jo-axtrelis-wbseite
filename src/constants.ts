import { MenuItem, Review } from './types';

export const RESTAURANT_DATA = {
  name: 'Mama Jo',
  fullName: 'Mama Jo – Äthiopisches Restaurant Heilbronn',
  address: 'Krumme Steige 4, 74074 Heilbronn',
  phone: '+49 7131 179797',
  email: 'info@mamajo-heilbronn.de',
  openingHours: [
    { day: 'Montag – Samstag', time: '17:00 – 22:30' },
    { day: 'Sonntag', time: '12:00 – 22:30' },
  ],
  googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Krumme+Steige+4+74074+Heilbronn',
};

export const MENU_ITEMS: MenuItem[] = [
  // Afrikanisch - Vorspeisen
  { id: '200', name: 'Katenga', description: 'Injera mit Tesmi und Berbere', price: '4,00 €', category: 'starter' },
  { id: '201', name: 'Sambussa mit Linsen', description: 'Gefüllte Teigtaschen mit Linsen und Dip', price: '6,90 €', category: 'starter' },
  { id: '202', name: 'Sambussa mit Hackfleisch', description: 'Gefüllte Teigtaschen mit Hackfleisch und Dip', price: '7,90 €', category: 'starter' },

  // Afrikanisch - Hauptspeisen
  { id: '220', name: 'Hamli', description: 'Blattspinat, Zwiebeln, Knoblauch, Paprika', price: '9,90 €', category: 'african', tags: ['Vegan'] },
  { id: '221', name: 'Timtimo', description: 'Rote Linsen, Zwiebeln, Tomaten, Knoblauch', price: '10,50 €', category: 'african', tags: ['Vegan'] },
  { id: '222', name: 'Gelbe Linsen mit Gemüse', description: 'Gelbe Linsen, saisonales Gemüse, Gewürze', price: '12,50 €', category: 'african', tags: ['Vegan'] },
  { id: '223', name: 'Alitscha', description: 'Weißkraut, Blumenkohl, Brokkoli, Karotten, Zwiebeln, Knoblauch', price: '10,90 €', category: 'african', tags: ['Vegan'] },
  { id: '224', name: 'Kichererbsen', description: 'Kichererbsen gekocht in würziger Soße', price: '11,50 €', category: 'african', tags: ['Vegan'] },
  { id: '225', name: 'Bamya', description: 'Okra gekocht in würziger Soße', price: '14,50 €', category: 'african', tags: ['Vegan'] },
  { id: '226', name: 'Zigni', description: 'Rindfleisch gekocht in würziger Soße', price: '14,50 €', category: 'african' },
  { id: '227', name: 'Bamya mit Zigni', description: 'Okra und Rindfleisch in würziger Soße', price: '14,50 €', category: 'african' },
  { id: '228', name: 'Kilwa Berai', description: 'Rindfleisch, angebratene Zwiebel, Paprika, Tomaten, Knoblauch', price: '15,00 €', category: 'african' },
  { id: '229', name: 'Zil Zil Pfanne', description: 'Rindfleischstreifen, Zwiebeln, Paprika, Tomaten, Knoblauch', price: '16,50 €', category: 'african' },
  { id: '230', name: 'Afrikanische Platte', description: 'Hamli, Timtimo, Alitscha, Zigni, Kilwa Berai – Serviert mit Injera (1 Person)', price: '17,50 €', category: 'african', tags: ['Beliebt'] },
  { id: '231', name: 'Afrikanische Platte Vegetarisch/Vegan', description: 'Hamli, Timtimo, Alitscha, Bamya, Kichererbsen – Serviert mit Injera (1 Person)', price: '17,50 €', category: 'african', tags: ['Vegan', 'Beliebt'] },

  // Deutsche Küche
  { id: '100', name: 'Schnitzel Wiener Art', description: 'Vom Schwein, mit Pommes oder Bratkartoffeln', price: '12,50 €', category: 'german' },
  { id: '101', name: 'Putenschnitzel', description: 'Mit Pommes oder Bratkartoffeln', price: '13,50 €', category: 'german' },
  { id: '102', name: 'Bratwurst mit Bratkartoffeln', description: 'Klassische Bratwurst mit knusprigen Bratkartoffeln', price: '9,50 €', category: 'german' },
  { id: '104', name: 'Fleischkäse', description: 'Mit 2 Spiegeleiern und Bratkartoffeln', price: '9,50 €', category: 'german' },
  { id: '106', name: 'Schweizer Wurstsalat mit Brot', description: 'Lyoner, Emmentaler, Zwiebeln, Gewürzgurken', price: '8,50 €', category: 'german' },
  { id: '112', name: 'Hamburger (100g)', description: 'Rindfleisch, Salat, Tomate, Zwiebeln, Gurke, mit Pommes', price: '7,50 €', category: 'german' },
  { id: '114', name: 'Hamburger (200g)', description: 'Rindfleisch, Salat, Tomate, Zwiebeln, Gurke, mit Pommes', price: '11,50 €', category: 'german' },
  { id: '117', name: 'Überbackenes Brot Spezial', description: 'Mit Schinken, Käse und Gemüse überbacken', price: '7,50 €', category: 'german' },
  { id: '118', name: 'Überbackenes Brot Vegetarisch', description: 'Mit Käse und Gemüse überbacken', price: '7,50 €', category: 'german', tags: ['Vegetarisch'] },

  // Snacks
  { id: '108', name: 'Chicken Wings mit Pommes', description: 'Knusprige Chicken Wings mit Pommes Frites', price: '7,50 €', category: 'snack' },
  { id: '110', name: 'Chicken Nuggets mit Pommes', description: 'Panierte Chicken Nuggets mit Pommes Frites', price: '8,50 €', category: 'snack' },
  { id: '120', name: 'Käsebrot', description: 'Frisches Brot mit Käse', price: '5,50 €', category: 'snack' },
  { id: '21', name: 'Flammkuchen Elsässer Art', description: 'Flammkuchenteig, Speck, Zwiebeln', price: '7,00 €', category: 'snack' },

  // Salate
  { id: '16', name: 'Bunter Salatteller', description: 'Blattsalat, Gurke, Tomate, Paprika', price: '7,80 €', category: 'salad' },
];

export const REVIEWS: Review[] = [
  { id: '1', name: 'Stefan M.', rating: 5, text: 'Die afrikanische Platte ist ein Traum! Super authentisch und die Gastgeberin ist unglaublich herzlich. Das beste äthiopische Restaurant in Heilbronn!', date: 'vor 2 Wochen' },
  { id: '2', name: 'Julia K.', rating: 5, text: 'Tolle Auswahl an veganen Gerichten. Das Injera ist das beste in der Region Heilbronn. Perfekte Lage am Trappensee.', date: 'vor einem Monat' },
  { id: '3', name: 'Markus W.', rating: 4, text: 'Gemütliche Atmosphäre im Tennisclub am Trappensee. Auch die deutschen Klassiker wie Schnitzel sind sehr lecker. Komme gerne wieder!', date: 'vor 3 Monaten' },
];
