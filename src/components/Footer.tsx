import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Coffee, Leaf } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Coffee className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold">MochaGiri Coffee Estate</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Experience authentic agro-tourism in the heart of Araku's world famous coffee country. 
              Three generations of sustainable farming and warm hospitality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">About Us</a></li>
              <li><a href="#tours" onClick={(e) => { e.preventDefault(); document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Our Tours</a></li>
              <li><a href="#planning" onClick={(e) => { e.preventDefault(); document.getElementById('planning')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Plan Your Visit</a></li>
              <li><a href="#location" onClick={(e) => { e.preventDefault(); document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">Location</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Gallery</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Coffee size={16} className="text-green-400" />
                <span className="text-gray-300">Coffee Tours</span>
              </li>
              <li className="flex items-center space-x-2">
                <Leaf size={16} className="text-green-400" />
                <span className="text-gray-300">Spice Garden Walks</span>
              </li>
              <li className="flex items-center space-x-2">
                <Coffee size={16} className="text-green-400" />
                <span className="text-gray-300">Farm Stays</span>
              </li>
              <li className="flex items-center space-x-2">
                <Leaf size={16} className="text-green-400" />
                <span className="text-gray-300">Organic Products</span>
              </li>
              <li className="flex items-center space-x-2">
                <Coffee size={16} className="text-green-400" />
                <span className="text-gray-300">Corporate Retreats</span>
              </li>
              <li className="flex items-center space-x-2">
                <Leaf size={16} className="text-green-400" />
                <span className="text-gray-300">Photography Tours</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-green-400 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-gray-300">MochaGiri Coffee Estate</p>
                  <p className="text-gray-300">AnanthaGiri - Sunkaramatta Road</p>
                  <p className="text-gray-300">AnanthaGiri, Araku , Andhra Pradesh, 571201</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="text-green-400 flex-shrink-0" size={18} />
                <div>
                  <p className="text-gray-300">+91 9876543210</p>
                  <p className="text-gray-300">+91 8765432109</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="text-green-400 flex-shrink-0" size={18} />
                <div>
                  <p className="text-gray-300">info@heritagecoffeeestate.com</p>
                  <p className="text-gray-300">bookings@heritagecoffeeestate.com</p>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="mt-6 p-4 bg-white/5 rounded-xl">
              <h5 className="font-semibold mb-2">Operating Hours</h5>
              <p className="text-gray-300 text-sm">Daily: 8:00 AM - 6:00 PM</p>
              <p className="text-gray-300 text-sm">Tours: 9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="text-center mb-8">
            <h4 className="text-xl font-semibold mb-3">Stay Connected</h4>
            <p className="text-gray-300 mb-6">Subscribe to our newsletter for the latest updates on tours, seasonal offerings, and special events.</p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-l-xl sm:rounded-l-xl sm:rounded-r-none text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button 
                onClick={() => alert('Thank you for subscribing! We\'ll keep you updated with our latest tours and offers.')}
                className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-r-xl sm:rounded-l-none font-semibold transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 MochaGiri Coffee Estate. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-green-400 transition-colors">Refund Policy</a>
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
            Made with ❤️ , Akash
          </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;