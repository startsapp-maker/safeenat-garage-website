import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col cursor-pointer" onClick={() => scrollToSection('hero')}>
            <h1 className="text-2xl md:text-3xl font-bold text-sky-700">
              Safeenat Al Sahra
            </h1>
            <p className="text-xs md:text-sm text-gray-600">Auto Maintenance Workshop</p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('specialities')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Specialities
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+97167431956">
              <Button className="bg-sky-600 hover:bg-sky-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <nav className="flex flex-col space-y-3">
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-left">
                Services
              </button>
              <button onClick={() => scrollToSection('specialities')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-left">
                Specialities
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-left">
                About
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-left">
                Contact
              </button>
              <a href="tel:+97167431956" className="mt-2">
                <Button className="w-full bg-sky-600 hover:bg-sky-700 text-white">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
