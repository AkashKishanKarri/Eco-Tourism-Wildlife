import React, { useState } from 'react';
import { MapPin, Navigation, Phone, Clock, Car, Camera, ExternalLink } from 'lucide-react';

const Location = () => {
  const [showStreetView, setShowStreetView] = useState(false);
  const [mapType, setMapType] = useState('satellite');

  // Coordinates for Coorg, Karnataka (sample coordinates)
  const coordinates = {
    lat: 18.271989,
    lng: 82.970736,
    zoom: 15
  };

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/place/Wooden+Bridge+Araku+Coffee+Plantation/@18.2719347,82.9706399,3a,75y,31.42h,80.54t/data=!3m7!1e1!3m5!1s_d0xu0JIDnLq2sR7HvlPlg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D9.462742565955509%26panoid%3D_d0xu0JIDnLq2sR7HvlPlg%26yaw%3D31.424804324052673!7i13312!8i6656!4m6!3m5!1s0x3a3bcb001c135381:0x32716f43698ae23c!8m2!3d18.2719817!4d82.9708777!16s%2Fg%2F11wv24dgrn?entry=ttu&g_ep=EgoyMDI1MDgxMy4wIKXMDSoASAFQAw%3D%3D`;
    window.open(url, '_blank');
  };

  const handleCallUs = () => {
    window.open('tel:+919876543210', '_self');
  };

  return (
    <section id="location" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Find Us in Paradise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Located in the heart of Araku's coffee country, our estate is easily accessible from AnanthaGiri and Araku Valley
            and surrounded by breathtaking natural beauty.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Map Section */}
          <div className="space-y-6">
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
              {/* Map Controls */}
              <div className="bg-white p-4 border-b">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">Interactive Map</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setMapType('roadmap')}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        mapType === 'roadmap' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Road
                    </button>
                    <button
                      onClick={() => setMapType('satellite')}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        mapType === 'satellite' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Satellite
                    </button>
                    <button
                      onClick={() => setShowStreetView(!showStreetView)}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        showStreetView 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <Camera size={16} className="inline mr-1" />
                      Street View
                    </button>
                  </div>
                </div>
              </div>

              {/* Map Display */}
              <div className="relative h-96">
                {!showStreetView ? (
                  <div className="relative w-full h-full">
                    <iframe
                      src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62616.42409709043!2d75.80690000000001!3d12.3375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba5465da938f40d%3A0x16a1c2c8844d3700!2sCoorg%2C%20Karnataka!5e${mapType === 'satellite' ? '1' : '0'}!3m2!1sen!2sin!4v1635500000000!5m2!1sen!2sin`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Heritage Coffee Estate Location"
                    />
                    <button
                      onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`, '_blank')}
                      className="absolute top-4 right-4 bg-white hover:bg-gray-50 p-2 rounded-lg shadow-md transition-colors"
                      title="Open in Google Maps"
                    >
                      <ExternalLink size={16} className="text-gray-600" />
                    </button>
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    <iframe
                      src={`https://www.google.com/maps/embed?pb=!4v1635500000000!6m8!1m7!1sCAoSLEFGMVFpcE1VUkVYVlVsWThEZUNRWXZiVlBEVXBSM1k3LUtqUWJJT2JYZTU!2m2!1d${coordinates.lat}!2d${coordinates.lng}!3f90!4f0!5f0.7820865974627469`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Heritage Coffee Estate Street View"
                    />
                    <button
                      onClick={() => window.open(`https://www.google.com/maps/@${coordinates.lat},${coordinates.lng},3a,75y,90h,90t/data=!3m7!1e1!3m5!1s-!2e0!6s%2F%2Fgeo0.ggpht.com%2Fcbk%3Fpanoid%3D-!7i13312!8i6656`, '_blank')}
                      className="absolute top-4 right-4 bg-white hover:bg-gray-50 p-2 rounded-lg shadow-md transition-colors"
                      title="Open Street View in Google Maps"
                    >
                      <ExternalLink size={16} className="text-gray-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex space-x-4">
              <button 
                onClick={handleGetDirections}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Navigation size={20} />
                <span>Get Directions</span>
              </button>
              <button 
                onClick={handleCallUs}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>Call Us</span>
              </button>
            </div>
          </div>

          {/* Location Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Location Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-green-600 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Address</h4>
                    <p className="text-gray-600">MochaGiri Coffee Estate<br />
                    Ananthagiri - Sunkaramatta Road<br />
                    Araku, Andhra Pradesh 571201, India</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="text-blue-600 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Operating Hours</h4>
                    <p className="text-gray-600">Daily: 8:00 AM - 6:00 PM<br />
                    Tours: 9:00 AM - 5:00 PM<br />
                    Closed on major holidays, We too need some break guys XD !!!</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Car className="text-purple-600 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">How to Reach</h4>
                    <p className="text-gray-600">45 minutes from Araku<br />
                    3 hours from Vijayanagaram<br />
                    2.5 hours from Visakhapatnam</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Weather Widget */}
            <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-2xl">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Current Weather</h4>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-800">22°C</div>
                  <div className="text-gray-600">Partly Cloudy</div>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <div>Humidity: 75%</div>
                  <div>Best time to visit!</div>
                </div>
              </div>
            </div>

            {/* Transportation Options */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Transportation</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="font-medium">Private Car</span>
                  <span className="text-green-600">Recommended</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="font-medium">Bus + Taxi</span>
                  <span className="text-blue-600">Budget friendly</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="font-medium">Organized Transport</span>
                  <span className="text-purple-600">Available on request</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;