import React, { useState } from 'react';
import { Clock, MapPin, Coffee, Camera, Utensils, Star, ChevronRight } from 'lucide-react';

const Planning = () => {
  const [selectedPlan, setSelectedPlan] = useState('half-day');

  const samplePlans = {
    'half-day': {
      title: "Half Day Experience",
      duration: "4 hours",
      price: 2500,
      timeline: [
        { time: "9:00 AM", activity: "Welcome & Farm Introduction", icon: <Coffee className="text-amber-600" size={20} />, duration: "30 min" },
        { time: "9:30 AM", activity: "Coffee Plantation Walk", icon: <MapPin className="text-green-600" size={20} />, duration: "90 min" },
        { time: "11:00 AM", activity: "Traditional Processing Demo", icon: <Star className="text-blue-600" size={20} />, duration: "45 min" },
        { time: "11:45 AM", activity: "Coffee Cupping Session", icon: <Coffee className="text-amber-600" size={20} />, duration: "45 min" },
        { time: "12:30 PM", activity: "Farm Fresh Lunch", icon: <Utensils className="text-red-600" size={20} />, duration: "60 min" }
      ]
    },
    'full-day': {
      title: "Full Day Adventure",
      duration: "8 hours",
      price: 4500,
      timeline: [
        { time: "8:00 AM", activity: "Sunrise Plantation Walk", icon: <Coffee className="text-orange-600" size={20} />, duration: "90 min" },
        { time: "9:30 AM", activity: "Traditional Breakfast", icon: <Utensils className="text-red-600" size={20} />, duration: "45 min" },
        { time: "10:15 AM", activity: "Coffee Processing Workshop", icon: <Star className="text-blue-600" size={20} />, duration: "2 hours" },
        { time: "12:15 PM", activity: "Farm to Table Lunch", icon: <Utensils className="text-red-600" size={20} />, duration: "90 min" },
        { time: "1:45 PM", activity: "Spice Garden Tour", icon: <MapPin className="text-green-600" size={20} />, duration: "90 min" },
        { time: "3:15 PM", activity: "Photography Session", icon: <Camera className="text-purple-600" size={20} />, duration: "90 min" },
        { time: "4:45 PM", activity: "Traditional Tea & Reflection", icon: <Coffee className="text-amber-600" size={20} />, duration: "75 min" }
      ]
    },
    'premium': {
      title: "Premium Heritage Experience",
      duration: "2 days",
      price: 8500,
      timeline: [
        { time: "Day 1 - 8:00 AM", activity: "Private Estate Tour", icon: <Star className="text-purple-600" size={20} />, duration: "3 hours" },
        { time: "11:00 AM", activity: "Master Cupping with Owner", icon: <Coffee className="text-amber-600" size={20} />, duration: "2 hours" },
        { time: "1:00 PM", activity: "Traditional Coorgi Feast", icon: <Utensils className="text-red-600" size={20} />, duration: "2 hours" },
        { time: "3:00 PM", activity: "Cultural Experience", icon: <MapPin className="text-green-600" size={20} />, duration: "2 hours" },
        { time: "Day 2 - 6:00 AM", activity: "Bird Watching Safari", icon: <Camera className="text-blue-600" size={20} />, duration: "2 hours" },
        { time: "8:00 AM", activity: "Cooking Workshop", icon: <Utensils className="text-red-600" size={20} />, duration: "3 hours" }
      ]
    }
  };

  const currentPlan = samplePlans[selectedPlan];

  return (
    <section id="planning" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Plan Your Perfect Day
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every visitor's journey is unique. Explore our sample itineraries and customize 
            your perfect agro-tourism experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Plan Selection */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Choose Your Experience</h3>
            <div className="space-y-4">
              {Object.entries(samplePlans).map(([key, plan]) => (
                <button
                  key={key}
                  onClick={() => setSelectedPlan(key)}
                  className={`w-full p-6 rounded-2xl text-left transition-all duration-300 ${
                    selectedPlan === key
                      ? 'bg-green-600 text-white shadow-lg transform scale-105'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold mb-2">{plan.title}</h4>
                      <div className="flex items-center space-x-4 text-sm opacity-90">
                        <div className="flex items-center space-x-1">
                          <Clock size={16} />
                          <span>{plan.duration}</span>
                        </div>
                        <div className="font-semibold">₹{plan.price.toLocaleString()}</div>
                      </div>
                    </div>
                    <ChevronRight 
                      size={20} 
                      className={`transition-transform ${selectedPlan === key ? 'rotate-90' : ''}`} 
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-8 bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-2xl">
              <h4 className="font-semibold text-gray-800 mb-4">What's Included</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Expert guided tours</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>All tastings & samples</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Fresh meals as per itinerary</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Transportation within estate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span>Take-home coffee samples</span>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-white to-green-50 p-8 rounded-3xl shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-gray-800">{currentPlan.title}</h3>
                  <div className="flex items-center space-x-6 text-gray-600 mt-2">
                    <div className="flex items-center space-x-2">
                      <Clock size={18} />
                      <span>{currentPlan.duration}</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      ₹{currentPlan.price.toLocaleString()}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                >
                  Customize Plan
                </button>
              </div>

              {/* Timeline */}
              <div className="relative">
                {currentPlan.timeline.map((item, index) => (
                  <div key={index} className="flex items-start space-x-6 pb-8 last:pb-0">
                    {/* Timeline Line */}
                    <div className="relative flex flex-col items-center">
                      <div className="w-12 h-12 bg-white rounded-full border-4 border-green-200 flex items-center justify-center shadow-md">
                        {item.icon}
                      </div>
                      {index < currentPlan.timeline.length - 1 && (
                        <div className="w-1 h-16 bg-gradient-to-b from-green-200 to-green-100 rounded-full mt-2"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-lg font-semibold text-gray-800">{item.activity}</h4>
                          <div className="text-sm text-gray-500 flex items-center space-x-4">
                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                              {item.duration}
                            </span>
                            <span className="font-mono bg-gray-100 px-3 py-1 rounded-full">
                              {item.time}
                            </span>
                          </div>
                        </div>
                        <div className="h-2 bg-gradient-to-r from-green-200 via-green-300 to-green-200 rounded-full opacity-60"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Call to Action */}
              <div className="mt-8 bg-gradient-to-r from-green-600 to-blue-600 p-6 rounded-2xl text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Ready to Book This Experience?</h4>
                    <p className="opacity-90">Secure your spot with just a few clicks</p>
                  </div>
                  <button 
                    onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Planning;