import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Location from './components/Location';
import Tours from './components/Tours';
import Planning from './components/Planning';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  const [selectedTour, setSelectedTour] = useState(null);
  const [bookingStep, setBookingStep] = useState('tours');
  const [bookingData, setBookingData] = useState({
    tour: null,
    date: '',
    time: '',
    guests: 1,
    activities: [],
    personalInfo: {
      name: '',
      email: '',
      phone: ''
    }
  });

  const handleTourSelect = (tour) => {
    setSelectedTour(tour);
    setBookingData(prev => ({ ...prev, tour }));
    setBookingStep('booking');
  };

  const updateBookingData = (data) => {
    setBookingData(prev => ({ ...prev, ...data }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Location />
      
      {bookingStep === 'tours' && (
        <>
          <Tours onTourSelect={handleTourSelect} />
          <Planning />
        </>
      )}
      
      {bookingStep === 'booking' && selectedTour && (
        <Booking
          tour={selectedTour}
          bookingData={bookingData}
          updateBookingData={updateBookingData}
          onBack={() => {
            setBookingStep('tours');
            setSelectedTour(null);
          }}
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;