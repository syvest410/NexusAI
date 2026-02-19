import React, { useState } from 'react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import { Calendar as CalendarIcon, Clock, Video, Check } from 'lucide-react';

const BookCall: React.FC = () => {
  const [booked, setBooked] = useState(false);

  // Mock data for the success message since we are replacing the dynamic form
  const bookingDetails = {
    date: new Date(),
    time: "10:00 AM",
    timezone: "Eastern Time - US & Canada",
    email: "client@example.com"
  };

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

          {/* Right Panel: Calendar Widget Placeholder */}
          <div className="p-6 lg:p-10 lg:w-2/3 bg-white flex flex-col relative justify-center">
            
            {booked ? (
              <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-dark-900 mb-2">Booking Confirmed!</h2>
                <p className="text-gray-600 mb-6 text-lg">
                  You are scheduled for <br />
                  <span className="font-bold text-dark-900 block mt-2">
                    {bookingDetails.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {bookingDetails.time}
                  </span>
                  <span className="text-sm text-gray-500 block mt-1">({bookingDetails.timezone})</span>
                </p>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 max-w-sm mx-auto">
                  <p className="text-sm text-gray-500 mb-4">
                    A calendar invitation has been sent to <strong>{bookingDetails.email}</strong>.
                  </p>
                  <button onClick={() => window.location.href = '/'} className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition-colors">
                    Back to Home
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full w-full border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50 p-8 text-center">
                 <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                    <CalendarIcon className="w-8 h-8 text-brand-500" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-2">Scheduler Integration</h3>
                 <p className="text-gray-500 max-w-md mb-8">
                   Replace this placeholder with your Calendly, HubSpot, or Acuity Scheduling embed code.
                 </p>

                 <div className="w-full max-w-lg bg-gray-900 rounded-lg overflow-hidden text-left shadow-lg mb-8">
                    <div className="bg-gray-800 px-4 py-2 flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-400 ml-2">embed-code.html</span>
                    </div>
                    <div className="p-4 overflow-x-auto">
                        <pre className="text-xs text-brand-300 font-mono whitespace-pre">
{`<!-- Calendly inline widget begin -->
<div 
  class="calendly-inline-widget" 
  data-url="https://calendly.com/your-link" 
  style="min-width:320px;height:630px;"
></div>
<script 
  type="text/javascript" 
  src="https://assets.calendly.com/assets/external/widget.js" 
  async
></script>
<!-- Calendly inline widget end -->`}
                        </pre>
                    </div>
                 </div>

                 <button 
                   onClick={() => setBooked(true)}
                   className="text-sm font-semibold text-brand-600 bg-brand-50 hover:bg-brand-100 px-4 py-2 rounded-lg transition-colors"
                 >
                   Preview "Booked" Success State
                 </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookCall;