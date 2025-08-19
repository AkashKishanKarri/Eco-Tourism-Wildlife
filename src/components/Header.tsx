import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Clock } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        {/* Top Info Bar */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm border-b border-green-200/30">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-green-700">
              <MapPin size={14} />
              <span>AnanthaGiri ,Araku, Andhra Pradesh, India</span>
            </div>
            <div className="flex items-center space-x-2 text-green-700">
              <Phone size={14} />
              <span>+91 9876543210</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-green-700">
            <Clock size={14} />
            <span>Open: 8:00 AM - 6:00 PM</span>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-green-800' : 'text-white'
            }`}>
              MochaGiri coffee Estates
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }} className={`font-medium hover:text-green-600 transition-colors cursor-pointer ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} className={`font-medium hover:text-green-600 transition-colors cursor-pointer ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>About</a>
            <a href="#location" onClick={(e) => { e.preventDefault(); document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' }); }} className={`font-medium hover:text-green-600 transition-colors cursor-pointer ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>Location</a>
            <a href="#tours" onClick={(e) => { e.preventDefault(); document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' }); }} className={`font-medium hover:text-green-600 transition-colors cursor-pointer ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>Tours</a>
            <a href="#planning" onClick={(e) => { e.preventDefault(); document.getElementById('planning')?.scrollIntoView({ behavior: 'smooth' }); }} className={`font-medium hover:text-green-600 transition-colors cursor-pointer ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>Planning</a>
            <button 
              onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium transition-colors"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden ${isScrolled ? 'text-gray-800' : 'text-white'}`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-green-200 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} className="text-gray-800 font-medium cursor-pointer">Home</a>
              <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} className="text-gray-800 font-medium cursor-pointer">About</a>
              <a href="#location" onClick={(e) => { e.preventDefault(); document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} className="text-gray-800 font-medium cursor-pointer">Location</a>
              <a href="#tours" onClick={(e) => { e.preventDefault(); document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} className="text-gray-800 font-medium cursor-pointer">Tours</a>
              <a href="#planning" onClick={(e) => { e.preventDefault(); document.getElementById('planning')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} className="text-gray-800 font-medium cursor-pointer">Planning</a>
              <button 
                onClick={() => { document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium self-start"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;