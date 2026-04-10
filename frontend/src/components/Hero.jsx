import React, { useEffect, useState } from 'react';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { businessInfo } from '../data/mock';

export const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/5050533/pexels-photo-5050533.jpeg"
          alt="Luxury Car Garage"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-3xl">
          {/* Animated Content */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="inline-block mb-4 px-4 py-2 bg-sky-600/20 backdrop-blur-sm border border-sky-400/30 rounded-full">
              <p className="text-sky-300 text-sm font-medium">Premium Auto Care Services</p>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
              {businessInfo.name}
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-sky-300 mb-6">
              {businessInfo.fullName}
            </h2>

            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              {businessInfo.description}
            </p>

            {/* Info Cards */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/20">
                <MapPin className="w-5 h-5 text-sky-400" />
                <span className="text-white text-sm">{businessInfo.location}</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/20">
                <Phone className="w-5 h-5 text-sky-400" />
                <span className="text-white text-sm">{businessInfo.phone}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-xl"
              >
                Book Service Now
              </Button>
              <a href={`https://wa.me/${businessInfo.whatsapp.replace(/\+/g, '')}`} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-sky-700 px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/70 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};
