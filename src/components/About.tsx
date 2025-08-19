import React from 'react';
import { Leaf, Coffee, Heart, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Leaf className="text-green-600" size={48} />,
      title: "Sustainable Farming",
      description: "Eco-friendly practices preserving biodiversity and supporting local communities for over 50 years."
    },
    {
      icon: <Coffee className="text-amber-600" size={48} />,
      title: "Premium Coffee",
      description: "Hand-picked Arabica beans grown at 3,000+ feet elevation, producing award-winning specialty coffee."
    },
    {
      icon: <Heart className="text-red-600" size={48} />,
      title: "Family Heritage",
      description: "Three generations of passionate farmers sharing traditional knowledge and modern innovation."
    },
    {
      icon: <Award className="text-blue-600" size={48} />,
      title: "Certified Organic",
      description: "Rainforest Alliance certified plantation ensuring highest quality and environmental standards."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Heritage Story
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nestled in the Western Ghats of Coorg, our family estate combines traditional 
            farming wisdom with sustainable practices, creating an authentic agro-tourism experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <div className="relative">
              <img
                src="https://zishta.com/cdn/shop/articles/Taste-of-Tradition-Exploring-the-Heritage-and-Legacy-of-Tea-and-Coffee-in-India-Zishta-1510-658418.jpg?v=1724156029&width=2048"
                alt="Coffee plantation worker"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-green-600">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                From Seed to your Cup Journey
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Experience the complete coffee journey from planting to processing. Walk through 
                our pepper vines, learn about intercropping benefits, and discover how we maintain 
                ecological balance while producing exceptional coffee.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-white rounded-xl shadow-md">
                <div className="text-2xl font-bold text-green-600">200</div>
                <div className="text-gray-600">Acres Estate</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-md">
                <div className="text-2xl font-bold text-amber-600">6+</div>
                <div className="text-gray-600">Coffee Varieties</div>
              </div>
            </div>
            
            <button 
              onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
            >
              Explore Our Tours
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
            >
              <div className="mb-6 flex justify-center">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-4">
                {feature.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;