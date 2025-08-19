import React, { useState } from 'react';
import { Clock, Users, Star, Calendar, Coffee, Leaf, Camera, Utensils } from 'lucide-react';

const Tours = ({ onTourSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const tours = [
    {
      id: 1,
      name: "Heritage Coffee Tour",
      category: "coffee",
      duration: "3 hours",
      maxGuests: 12,
      rating: 4.9,
      price: 900,
      image: "https://www.ptttour.com/wp-content/uploads/2024/08/DSCF0640.jpg",
      description: "Experience the complete coffee journey from seed to cup. Learn about sustainable farming, processing, and taste premium varieties.",
      highlights: ["Coffee processing demo", "Cupping session", "Farm walk", "Traditional breakfast"],
      timeSlots: ["9:00 AM", "1:00 PM", "3:00 PM"],
      icon: <Coffee className="text-amber-600" size={24} />
    },
    {
      id: 2,
      name: "Spice Trail Adventure",
      category: "spice",
      duration: "2.5 hours",
      maxGuests: 15,
      rating: 4.8,
      price: 1000,
      image: "https://www.aciar.gov.au/sites/default/files/styles/blog_banner/public/2021-11/shutterstock_538059766%20copy.jpg",
      description: "Explore our pepper vines and spice gardens. Discover medicinal plants and traditional uses of various spices.",
      highlights: ["Pepper climbing demo", "Spice identification", "Traditional medicine", "Spice tasting"],
      timeSlots: ["10:00 AM", "2:00 PM", "4:00 PM"],
      icon: <Leaf className="text-green-600" size={24} />
    },
    {
      id: 3,
      name: "Photography Expedition",
      category: "photography",
      duration: "4 hours",
      maxGuests: 8,
      rating: 4.9,
      price: 800,
      image: "https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
      description: "Capture the beauty of plantation life with guided photography sessions. Perfect for nature and agricultural photography enthusiasts.",
      highlights: ["Golden hour shoots", "Macro photography", "Bird watching", "Professional tips"],
      timeSlots: ["6:00 AM", "4:00 PM"],
      icon: <Camera className="text-blue-600" size={24} />
    },
    {
      id: 4,
      name: "Farm to Table Experience",
      category: "culinary",
      duration: "5 hours",
      maxGuests: 10,
      rating: 5.0,
      price: 1000,
      image: "https://www.bikehike.com/sites/default/files/blog/Farm%20to%20table%20experience.jpg",
      description: "Immersive culinary journey featuring traditional Coorgi cuisine prepared with fresh farm ingredients.",
      highlights: ["Cooking workshop", "Traditional recipes", "Farm-fresh ingredients", "Multi-course meal"],
      timeSlots: ["11:00 AM"],
      icon: <Utensils className="text-red-600" size={24} />
    },
    {
      id: 5,
      name: "Full Day Estate Experience",
      category: "premium",
      duration: "8 hours",
      maxGuests: 6,
      rating: 4.9,
      price: 1500,
      image: "https://ceres.co.nz/cdn/shop/files/Ceres_Nov_2021__16.jpg?v=1702440611",
      description: "Complete immersion in plantation life with all experiences combined. Perfect for serious agro-tourism enthusiasts.",
      highlights: ["All tours included", "Lunch & dinner", "Personal guide", "Certificate of completion"],
      timeSlots: ["8:00 AM"],
      icon: <Star className="text-purple-600" size={24} />
    },
    {
      id: 6,
      name: "Sunrise Plantation Walk",
      category: "nature",
      duration: "2 hours",
      maxGuests: 20,
      rating: 4.7,
      price: 800,
      image: "https://images.cnbctv18.com/wp-content/uploads/2023/04/Coffee-beans.jpg",
      description: "Early morning guided walk through misty plantations. Experience the serenity and witness nature awakening.",
      highlights: ["Sunrise views", "Bird watching", "Fresh air", "Traditional tea"],
      timeSlots: ["6:00 AM", "6:30 AM"],
      icon: <Leaf className="text-orange-600" size={24} />
    }
  ];

  const categories = [
    { id: 'all', name: 'All Tours', count: tours.length },
    { id: 'coffee', name: 'Coffee', count: tours.filter(t => t.category === 'coffee').length },
    { id: 'spice', name: 'Spice', count: tours.filter(t => t.category === 'spice').length },
    { id: 'culinary', name: 'Culinary', count: tours.filter(t => t.category === 'culinary').length },
    { id: 'photography', name: 'Photography', count: tours.filter(t => t.category === 'photography').length },
    { id: 'premium', name: 'Premium', count: tours.filter(t => t.category === 'premium').length },
    { id: 'nature', name: 'Nature', count: tours.filter(t => t.category === 'nature').length }
  ];

  const filteredTours = selectedCategory === 'all' 
    ? tours 
    : tours.filter(tour => tour.category === selectedCategory);

  return (
    <section id="tours" className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Discover Our Experiences
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our carefully curated tours designed to showcase the best of 
            plantation life and sustainable agriculture practices.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-green-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 border border-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Tours Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour, index) => (
            <div
              key={tour.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Tour Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm p-2 rounded-lg">
                    {tour.icon}
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ₹{tour.price.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Tour Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{tour.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-sm font-medium text-gray-600">{tour.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {tour.description}
                </p>

                {/* Tour Details */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users size={16} />
                    <span>Max {tour.maxGuests}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {tour.highlights.slice(0, 3).map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                    {tour.highlights.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{tour.highlights.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">Available Times:</p>
                  <div className="flex flex-wrap gap-2">
                    {tour.timeSlots.map((time, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded border"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Book Button */}
                <button
                  onClick={() => onTourSelect(tour)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <Calendar size={18} />
                  <span>Book This Experience</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTours.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tours found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Tours;