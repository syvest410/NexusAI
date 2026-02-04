import React, { useState } from 'react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import { Calendar as CalendarIcon, Clock, Video, ChevronLeft, ChevronRight, Check, Globe } from 'lucide-react';

const BookCall: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [booked, setBooked] = useState(false);
  const [timezone, setTimezone] = useState("Eastern Time - US & Canada");

  // Calendar Helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const isWeekend = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6;
  };

  const isPast = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const generateTimeSlots = () => {
    const slots = [];
    const startHour = 9; // 9 AM
    const endHour = 17; // 5 PM
    for (let i = startHour; i < endHour; i++) {
      slots.push(`${i > 12 ? i - 12 : i}:00 ${i >= 12 ? 'PM' : 'AM'}`);
      slots.push(`${i > 12 ? i - 12 : i}:30 ${i >= 12 ? 'PM' : 'AM'}`);
    }
    return slots;
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate && selectedTime && formData.name && formData.email) {
      // Simulate API call
      setTimeout(() => setBooked(true), 1500);
    }
  };

  // Calendar Render Logic
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptySlots = Array.from({ length: firstDay }, (_, i) => i);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <Layout>
      <SEOHead 
        title="Book Your AI Strategy Call" 
        description="Schedule a free 15-minute consultation to discuss your automation needs."
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row min-h-[650px]">
          
          {/* Left Panel: Service Info */}
          <div className="bg-brand-900 p-8 lg:p-10 text-white lg:w-1/3 flex flex-col justify-between shrink-0 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="relative z-10">
              <div className="inline-block bg-brand-800 rounded-full px-3 py-1 text-xs font-semibold text-brand-300 mb-6 border border-brand-700">
                NexusAI Strategy Team
              </div>
              <h1 className="text-3xl font-bold mb-6">Discovery Call</h1>
              <p className="text-brand-100 mb-8 leading-relaxed text-sm lg:text-base">
                In this 15-minute session, we will audit your current workflow and identify the highest ROI opportunities for automation.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-brand-400 mt-1 mr-4 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">15 Minutes</p>
                    <p className="text-xs text-brand-300">Short & focused</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Video className="h-5 w-5 text-brand-400 mt-1 mr-4 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Google Meet</p>
                    <p className="text-xs text-brand-300">Link sent upon confirmation</p>
                  </div>
                </div>
                 <div className="flex items-start">
                  <CalendarIcon className="h-5 w-5 text-brand-400 mt-1 mr-4 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Live Strategy</p>
                    <p className="text-xs text-brand-300">Actionable advice, no sales pressure</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-8 border-t border-brand-800 hidden lg:block">
               <p className="text-sm text-brand-300 italic">"The best 15 minutes I spent on my business this year."</p>
               <p className="text-xs text-brand-400 mt-2 font-bold">- Sarah J., Real Estate Broker</p>
            </div>
          </div>

          {/* Right Panel: Calendar Widget */}
          <div className="p-6 lg:p-10 lg:w-2/3 bg-white flex flex-col relative">
             {/* Note for developer about embed */}
             {/* 
                <!-- CALENDLY / HUBSPOT EMBED PLACEHOLDER -->
                To replace this custom UI with a real embed:
                1. Delete everything inside this div.
                2. Paste your iframe code here. 
                Example: <iframe src="https://calendly.com/your-link" width="100%" height="100%"></iframe>
             */}

            {booked ? (
              <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-dark-900 mb-2">Booking Confirmed!</h2>
                <p className="text-gray-600 mb-6 text-lg">
                  You are scheduled for <br />
                  <span className="font-bold text-dark-900 block mt-2">
                    {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedTime}
                  </span>
                  <span className="text-sm text-gray-500 block mt-1">({timezone})</span>
                </p>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 max-w-sm mx-auto">
                  <p className="text-sm text-gray-500 mb-4">
                    A calendar invitation has been sent to <strong>{formData.email}</strong>.
                  </p>
                  <button onClick={() => window.location.href = '/'} className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition-colors">
                    Back to Home
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-dark-900 mb-6">Select a Date & Time</h2>
                
                <div className="flex flex-col md:flex-row gap-8 h-full">
                  {/* Calendar Grid */}
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-bold text-lg text-gray-800">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                      <div className="flex space-x-2">
                         <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronLeft className="w-5 h-5 text-gray-600" /></button>
                         <button onClick={handleNextMonth} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="w-5 h-5 text-gray-600" /></button>
                      </div>
                    </div>

                    <div className="grid grid-cols-7 gap-2 text-center mb-2">
                      {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                        <div key={day} className="text-[10px] font-bold text-gray-400 tracking-wider py-1">{day}</div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-2">
                      {emptySlots.map(slot => <div key={`empty-${slot}`} />)}
                      {daysArray.map(day => {
                        const unavailable = isWeekend(day) || isPast(day);
                        const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === currentDate.getMonth();
                        
                        return (
                          <button
                            key={day}
                            disabled={unavailable}
                            onClick={() => {
                              const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                              setSelectedDate(newDate);
                              setSelectedTime(null); // Reset time when date changes
                            }}
                            className={`
                              h-12 w-full rounded-lg flex items-center justify-center text-sm font-medium transition-all relative
                              ${isSelected ? 'bg-brand-600 text-white shadow-lg scale-105 z-10' : ''}
                              ${!unavailable && !isSelected ? 'bg-blue-50/50 hover:bg-brand-50 text-brand-900 hover:text-brand-600' : ''}
                              ${unavailable ? 'text-gray-300 cursor-not-allowed bg-transparent' : 'cursor-pointer'}
                            `}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                    
                    {/* Timezone Selector */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Time Zone</label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <select 
                          className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
                          value={timezone}
                          onChange={(e) => setTimezone(e.target.value)}
                        >
                          <option>Eastern Time - US & Canada</option>
                          <option>Pacific Time - US & Canada</option>
                          <option>Central Time - US & Canada</option>
                          <option>Mountain Time - US & Canada</option>
                          <option>London - UK</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Time Slots & Form */}
                  <div className="md:w-72 border-l border-gray-100 md:pl-8 flex flex-col">
                    {!selectedDate ? (
                      <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center py-10 md:py-0 bg-gray-50/50 rounded-xl border-2 border-dashed border-gray-100">
                        <CalendarIcon className="w-12 h-12 mb-3 opacity-20" />
                        <p className="text-sm font-medium">Select a date to view available times</p>
                      </div>
                    ) : !selectedTime ? (
                      <div className="flex flex-col h-full overflow-hidden animate-fade-in-up">
                        <p className="text-sm font-bold text-gray-900 mb-4 text-center md:text-left">
                          {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                        <div className="overflow-y-auto pr-2 space-y-2 max-h-[400px] custom-scrollbar">
                          {generateTimeSlots().map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className="w-full py-3 px-4 rounded-lg border border-brand-200 text-brand-700 hover:border-brand-500 hover:bg-brand-600 hover:text-white transition-all text-sm font-bold shadow-sm"
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col h-full animate-fade-in-up">
                        <div className="mb-6">
                           <div className="flex justify-between items-center mb-2">
                             <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Selected Slot</p>
                             <button onClick={() => setSelectedTime(null)} className="text-xs text-brand-600 font-bold hover:underline">Change</button>
                           </div>
                           <div className="bg-brand-50 p-3 rounded-lg border border-brand-100 flex items-center">
                             <Clock className="w-4 h-4 text-brand-500 mr-2" />
                             <div className="text-sm">
                               <span className="font-bold text-brand-900">{selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                               <span className="mx-1 text-gray-400">|</span>
                               <span className="text-brand-900">{selectedTime}</span>
                             </div>
                           </div>
                        </div>

                        <form onSubmit={handleBooking} className="space-y-4 mt-auto">
                          <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Full Name</label>
                            <input 
                              type="text" 
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none transition-shadow" 
                              placeholder="Your Name"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Email Address</label>
                            <input 
                              type="email" 
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none transition-shadow" 
                              placeholder="you@company.com"
                            />
                          </div>
                          <button type="submit" className="w-full bg-brand-600 text-white font-bold py-3.5 rounded-lg hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20 text-sm mt-2">
                            Confirm Booking
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookCall;