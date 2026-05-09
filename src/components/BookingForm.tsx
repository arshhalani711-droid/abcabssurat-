/* src/components/BookingForm.tsx */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Calendar, Clock, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const RIDE_TYPES = [
  { id: 'sedan', name: 'Premium Sedan', price: 15, icon: '🚗' },
  { id: 'suv', name: 'Elite SUV', price: 25, icon: '🚙' },
  { id: 'innova', name: 'Spacious Innova', price: 30, icon: '🚖' },
];

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);
  const [isBookingLoading, setIsBookingLoading] = useState(false);
  const [formData, setFormData] = useState({
    pickup: '',
    destination: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
    passengers: '1 Passenger',
    carModel: 'sedan'
  });

  const estimatedFare = formData.carModel === 'sedan' ? 450 : formData.carModel === 'suv' ? 750 : 900;
  const estimatedArrival = Math.floor(Math.random() * 8) + 3; // Random 3-10 mins

  const handleBooking = async () => {
    if (!formData.pickup || !formData.destination) {
      alert("Please enter pickup and destination locations.");
      return;
    }
    
    setIsBookingLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Save to local storage for Admin Portal
    const newBooking = {
      id: `BK-${Math.floor(Math.random() * 900) + 100}`,
      ...formData,
      status: 'pending',
      fare: estimatedFare,
      customerName: 'Guest User'
    };
    
    const existingBookings = JSON.parse(localStorage.getItem('ab_cab_bookings') || '[]');
    localStorage.setItem('ab_cab_bookings', JSON.stringify([newBooking, ...existingBookings]));
    
    // Trigger storage event for other components in same tab (custom dispatch)
    window.dispatchEvent(new Event('storage'));

    setIsBookingLoading(false);
    setIsBookingConfirmed(true);
  };

  const handleModelChange = (id: string) => {
    setFormData(prev => ({ ...prev, carModel: id }));
  };

  return (
    <section id="book" className="py-24 px-6 md:px-12 bg-gradient-to-b from-matte-black to-black relative">
      <AnimatePresence>
        {isBookingConfirmed && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingConfirmed(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-panel w-full max-w-lg rounded-[2.5rem] p-8 md:p-12 relative z-10 overflow-hidden border-gold/20"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10 text-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12, delay: 0.2 }}
                  className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-8 gold-glow"
                >
                  <CheckCircle2 className="text-matte-black" size={40} />
                </motion.div>
                
                <h3 className="text-3xl font-display font-bold mb-2">BOOKING CONFIRMED</h3>
                <p className="text-white/50 text-sm mb-8 leading-relaxed">
                  Your premium ride has been dispatched. Your driver will arrive shortly at your location.
                </p>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8 text-left space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">Estimated Arrival</span>
                    <span className="text-2xl font-display font-bold">{estimatedArrival} MINS</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 w-2 h-2 rounded-full bg-gold shrink-0"></div>
                      <div>
                        <p className="text-[10px] uppercase text-white/30 font-bold leading-none mb-1">Pickup</p>
                        <p className="text-sm font-medium">{formData.pickup}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="mt-1 w-2 h-2 rounded-full border border-gold shrink-0"></div>
                      <div>
                        <p className="text-[10px] uppercase text-white/30 font-bold leading-none mb-1">Destination</p>
                        <p className="text-sm font-medium">{formData.destination}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                    <div>
                      <p className="text-[10px] uppercase text-white/30 font-bold leading-none mb-1">Class</p>
                      <p className="text-sm font-medium uppercase">{formData.carModel}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-white/30 font-bold leading-none mb-1">Estimate</p>
                      <p className="text-sm font-medium">₹{estimatedFare}.00</p>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsBookingConfirmed(false)}
                  className="w-full py-4 border border-white/10 rounded-2xl text-sm font-bold tracking-widest hover:bg-white/5 transition-all uppercase"
                >
                  Close Window
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-4"
          >
            SECURE YOUR <span className="text-gold">JOURNEY</span>
          </motion.h2>
          <p className="text-white/50 max-w-xl mx-auto font-light">
            Enter your details below to get an instant fare estimate and book your premium ride across Surat.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form Area */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="space-y-8">
              {/* Step 1: Locations */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Pickup Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gold opacity-50" size={18} />
                    <input 
                      type="text" 
                      placeholder="Enter pickup point"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all text-sm"
                      value={formData.pickup}
                      onChange={(e) => setFormData({...formData, pickup: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Destination</label>
                  <div className="relative">
                    <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 text-gold opacity-50" size={18} />
                    <input 
                      type="text" 
                      placeholder="Enter drop point"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all text-sm"
                      value={formData.destination}
                      onChange={(e) => setFormData({...formData, destination: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Date & Time */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gold opacity-50" size={18} />
                    <input 
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all text-sm appearance-none" 
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold opacity-50" size={18} />
                    <input 
                      type="time" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all text-sm" 
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Passengers</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gold opacity-50" size={18} />
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all text-sm appearance-none cursor-pointer"
                      value={formData.passengers}
                      onChange={(e) => setFormData({...formData, passengers: e.target.value})}
                    >
                      <option className="bg-matte-black">1 Passenger</option>
                      <option className="bg-matte-black">2 Passengers</option>
                      <option className="bg-matte-black">3 Passengers</option>
                      <option className="bg-matte-black">4 Passengers</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Ride Type Selector */}
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Select Car Category</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {RIDE_TYPES.map((type) => (
                    <label 
                      key={type.id}
                      className={cn(
                        "relative flex items-center p-4 rounded-2xl border cursor-pointer transition-all hover:bg-white/5",
                        formData.carModel === type.id 
                          ? "bg-gold/10 border-gold gold-glow" 
                          : "bg-white/5 border-white/10"
                      )}
                    >
                      <input 
                        type="radio" 
                        name="carModel" 
                        value={type.id}
                        className="sr-only"
                        checked={formData.carModel === type.id}
                        onChange={() => handleModelChange(type.id)}
                      />
                      <div className="flex items-center gap-4 w-full">
                        <div className="text-3xl">{type.icon}</div>
                        <div className="flex-grow">
                          <h4 className={cn(
                            "text-sm font-bold uppercase tracking-tight",
                            formData.carModel === type.id ? "text-gold" : "text-white"
                          )}>
                            {type.name}
                          </h4>
                          <p className="text-[10px] text-white/40 font-medium">Starting from ₹{type.price}/km</p>
                        </div>
                        <div className={cn(
                          "w-5 h-5 rounded-full border flex items-center justify-center transition-all",
                          formData.carModel === type.id ? "border-gold" : "border-white/20"
                        )}>
                          {formData.carModel === type.id && (
                            <div className="w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                          )}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBooking}
                disabled={isBookingLoading}
                className={cn(
                  "w-full font-bold py-5 rounded-2xl flex items-center justify-center gap-4 text-lg gold-glow transition-all",
                  isBookingLoading ? "bg-gold/50 cursor-not-allowed" : "bg-gold text-matte-black"
                )}
              >
                {isBookingLoading ? (
                  <>
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 border-2 border-matte-black/30 border-t-matte-black rounded-full"
                    />
                    PROCESSING...
                  </>
                ) : (
                  <>
                    REQUEST RIDE NOW <ArrowRight />
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Right Side Info Pane */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="glass-panel rounded-3xl p-8 relative overflow-hidden"
            >
              <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                FARE SUMMARY
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/40">Base Fare</span>
                  <span className="text-gold font-mono">₹{estimatedFare - 50}.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/40">Service Charge</span>
                  <span className="text-gold font-mono">₹50.00</span>
                </div>
                <div className="w-full h-px bg-white/10"></div>
                <div className="flex justify-between items-center">
                  <span className="font-bold">Total Estimate</span>
                  <motion.span 
                    key={estimatedFare}
                    initial={{ scale: 1.2, color: '#D4AF37' }}
                    animate={{ scale: 1, color: '#FFF' }}
                    className="text-3xl font-display font-bold"
                  >
                    ₹{estimatedFare}.00
                  </motion.span>
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 flex gap-4 items-start border border-white/5">
                <CheckCircle2 className="text-gold shrink-0 mt-1" size={18} />
                <div className="text-[11px] leading-relaxed text-white/50 italic">
                  * Fare estimates are based on current traffic and selected ride class. Actual fare may vary slightly.
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="glass-panel rounded-3xl p-8 border-gold/10"
            >
              <h4 className="text-sm font-bold text-gold mb-4 uppercase tracking-widest">Why AB CAB?</h4>
              <ul className="space-y-4">
                {[
                  'GPS Live Tracking',
                  'Professional Uniformed Drivers',
                  'Sanitized Luxury Vehicles',
                  'SOS Emergency Support'
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs text-white/70">
                    <div className="w-1 h-1 rounded-full bg-gold"></div>
                    {text}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
