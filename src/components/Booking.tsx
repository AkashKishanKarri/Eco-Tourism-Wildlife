import React, { useState } from 'react';
import { Calendar, Clock, Users, CreditCard, MapPin, Phone, Mail, ArrowLeft, Check, X } from 'lucide-react';

const Booking = ({ tour, bookingData, updateBookingData, onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  // Generate available dates (next 30 days)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      // Skip Sundays (day 0)
      if (date.getDay() !== 0) {
        dates.push({
          date: date.toISOString().split('T')[0],
          display: date.toLocaleDateString('en-IN', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
          }),
          available: Math.random() > 0.3 // 70% chance of availability
        });
      }
    }
    return dates.slice(0, 20); // Show 20 available dates
  };

  const availableDates = generateAvailableDates();
  const totalPrice = tour.price * guests;
  const taxes = Math.round(totalPrice * 0.18); // 18% GST
  const finalPrice = totalPrice + taxes;

  const steps = [
    { id: 1, name: 'Date & Time', icon: <Calendar size={20} /> },
    { id: 2, name: 'Guest Details', icon: <Users size={20} /> },
    { id: 3, name: 'Payment', icon: <CreditCard size={20} /> },
    { id: 4, name: 'Confirmation', icon: <Check size={20} /> }
  ];

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setBookingComplete(true);
      setCurrentStep(4);
    }, 3000);
  };

  if (bookingComplete && currentStep === 4) {
    return (
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50 min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="text-green-600" size={40} />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Booking Confirmed!</h1>
            <p className="text-lg text-gray-600 mb-8">
              Your agro-tourism experience has been successfully booked. 
              We'll send you a confirmation email shortly.
            </p>

            <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tour:</span>
                  <span className="font-semibold">{tour.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-semibold">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-semibold">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Guests:</span>
                  <span className="font-semibold">{guests}</span>
                </div>
                <div className="flex justify-between border-t pt-3">
                  <span className="text-gray-800 font-semibold">Total Paid:</span>
                  <span className="text-green-600 font-bold text-lg">₹{finalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onBack}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-6 rounded-xl font-semibold transition-colors cursor-pointer"
              >
                Book Another Tour
              </button>
              <button 
                onClick={() => alert('Confirmation downloaded! Check your downloads folder.')}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors"
              >
                Download Confirmation
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Tours</span>
          </button>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className={`flex items-center space-x-3 ${
                    currentStep >= step.id ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      currentStep >= step.id 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-200 text-gray-400'
                    }`}>
                      {step.icon}
                    </div>
                    <span className="font-medium hidden sm:block">{step.name}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-1 rounded-full ${
                      currentStep > step.id ? 'bg-green-600' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-xl p-8">
                {/* Step 1: Date & Time */}
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Select Date & Time</h2>
                    
                    {/* Date Selection */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Available Dates</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {availableDates.map((dateOption) => (
                          <button
                            key={dateOption.date}
                            onClick={() => setSelectedDate(dateOption.date)}
                            disabled={!dateOption.available}
                            className={`p-3 rounded-xl text-sm font-medium transition-all ${
                              selectedDate === dateOption.date
                                ? 'bg-green-600 text-white shadow-lg'
                                : dateOption.available
                                ? 'bg-gray-50 text-gray-700 hover:bg-green-50 hover:text-green-600'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            {dateOption.display}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Selection */}
                    {selectedDate && (
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Available Times</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {tour.timeSlots.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`p-3 rounded-xl font-medium transition-all ${
                                selectedTime === time
                                  ? 'bg-green-600 text-white shadow-lg'
                                  : 'bg-gray-50 text-gray-700 hover:bg-green-50 hover:text-green-600'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Guests */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Number of Guests</h3>
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center font-bold"
                        >
                          -
                        </button>
                        <span className="text-xl font-semibold px-4">{guests}</span>
                        <button
                          onClick={() => setGuests(Math.min(tour.maxGuests, guests + 1))}
                          className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center font-bold"
                        >
                          +
                        </button>
                        <span className="text-sm text-gray-600">Max {tour.maxGuests} guests</span>
                      </div>
                    </div>

                    <button
                      onClick={handleNextStep}
                      disabled={!selectedDate || !selectedTime}
                      className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition-colors"
                    >
                      Continue to Guest Details
                    </button>
                  </div>
                )}

                {/* Step 2: Guest Details */}
                {currentStep === 2 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Guest Details</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <input
                          type="text"
                          value={personalInfo.name}
                          onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Enter your full name"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                        <input
                          type="email"
                          value={personalInfo.email}
                          onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Enter your email"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          value={personalInfo.phone}
                          onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
                        <textarea
                          value={personalInfo.specialRequests}
                          onChange={(e) => setPersonalInfo({...personalInfo, specialRequests: e.target.value})}
                          rows={4}
                          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Any dietary restrictions, accessibility needs, or special occasions..."
                        />
                      </div>
                    </div>

                    <div className="flex space-x-4 mt-8">
                      <button
                        onClick={handlePrevStep}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-xl font-semibold transition-colors"
                      >
                        Previous
                      </button>
                      <button
                        onClick={handleNextStep}
                        disabled={!personalInfo.name || !personalInfo.email || !personalInfo.phone}
                        className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition-colors"
                      >
                        Continue to Payment
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {currentStep === 3 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Details</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name *</label>
                        <input
                          type="text"
                          value={paymentInfo.cardholderName}
                          onChange={(e) => setPaymentInfo({...paymentInfo, cardholderName: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Name on card"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Number *</label>
                        <input
                          type="text"
                          value={paymentInfo.cardNumber}
                          onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date *</label>
                          <input
                            type="text"
                            value={paymentInfo.expiryDate}
                            onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: e.target.value})}
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="MM/YY"
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">CVV *</label>
                          <input
                            type="text"
                            value={paymentInfo.cvv}
                            onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="123"
                            maxLength={4}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-4 mt-8">
                      <button
                        onClick={handlePrevStep}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-xl font-semibold transition-colors"
                      >
                        Previous
                      </button>
                      <button
                        onClick={handlePayment}
                        disabled={isProcessing || !paymentInfo.cardNumber || !paymentInfo.expiryDate || !paymentInfo.cvv || !paymentInfo.cardholderName}
                        className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                      >
                        {isProcessing ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            <span>Processing...</span>
                          </>
                        ) : (
                          <>
                            <CreditCard size={18} />
                            <span>Complete Payment</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl shadow-xl p-6 sticky top-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Booking Summary</h3>
                
                {/* Tour Image */}
                <div className="mb-6">
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-32 object-cover rounded-xl"
                  />
                </div>

                {/* Tour Details */}
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-800">{tour.name}</h4>
                    <p className="text-sm text-gray-600">{tour.duration}</p>
                  </div>
                  
                  {selectedDate && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar size={16} className="text-gray-400" />
                      <span>{new Date(selectedDate).toLocaleDateString('en-IN', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                  )}
                  
                  {selectedTime && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock size={16} className="text-gray-400" />
                      <span>{selectedTime}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Users size={16} className="text-gray-400" />
                    <span>{guests} guest{guests > 1 ? 's' : ''}</span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="border-t pt-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tour price × {guests}</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Taxes & fees</span>
                    <span>₹{taxes.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t pt-3 font-bold text-lg">
                    <span>Total</span>
                    <span className="text-green-600">₹{finalPrice.toLocaleString()}</span>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="mt-6 pt-4 border-t">
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Check size={16} className="text-green-600" />
                      <span>Free cancellation up to 24 hours</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check size={16} className="text-green-600" />
                      <span>Instant confirmation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check size={16} className="text-green-600" />
                      <span>Secure payment processing</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;