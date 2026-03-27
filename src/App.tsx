import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Kitchen from './components/Kitchen';
import MenuSection from './components/Menu';
import About from './components/About';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { RESTAURANT_DATA } from './constants';

export default function App() {
  useEffect(() => {
    // Add structured data for SEO - Restaurant
    const restaurantSchema = document.createElement('script');
    restaurantSchema.type = 'application/ld+json';
    restaurantSchema.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "Mama Jo – Äthiopisches Restaurant Heilbronn",
      "image": "/images/afrikanische-platte.jpg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Krumme Steige 4",
        "addressLocality": "Heilbronn",
        "addressRegion": "Baden-Württemberg",
        "postalCode": "74074",
        "addressCountry": "DE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 49.1355,
        "longitude": 9.2275
      },
      "telephone": RESTAURANT_DATA.phone,
      "email": RESTAURANT_DATA.email,
      "servesCuisine": ["Eritrean", "Ethiopian", "African", "German", "Swabian"],
      "menu": window.location.origin + "/#menu",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "17:00",
          "closes": "22:30"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Sunday",
          "opens": "12:00",
          "closes": "22:30"
        }
      ],
      "url": window.location.origin,
      "priceRange": "€€",
      "acceptsReservations": "True",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.7",
        "reviewCount": "85"
      }
    });
    document.head.appendChild(restaurantSchema);

    // Add BreadcrumbList schema
    const breadcrumbSchema = document.createElement('script');
    breadcrumbSchema.type = 'application/ld+json';
    breadcrumbSchema.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Startseite",
          "item": window.location.origin
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Speisekarte",
          "item": window.location.origin + "/#menu"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Kontakt",
          "item": window.location.origin + "/#contact"
        }
      ]
    });
    document.head.appendChild(breadcrumbSchema);

    return () => {
      document.head.removeChild(restaurantSchema);
      document.head.removeChild(breadcrumbSchema);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Kitchen />
        <MenuSection />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
