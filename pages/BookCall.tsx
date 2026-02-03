import React from 'react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import { Calendar, Clock, Video } from 'lucide-react';

const BookCall: React.FC = () => {
  return (
    <Layout>
      <SEOHead 
        title="Book Your AI Strategy Call" 
        description="Schedule a free 15-minute consultation to discuss your automation needs."
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
          {/* Left info side */}
          <div className="bg-brand-900 p-10 text-white md:w-2/5 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-6">Discovery Call</h1>
              <p className="text-brand-100 mb-8 leading-relaxed">
                In this 15-minute session, we will audit your current workflow and identify the highest ROI opportunities for automation.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-brand-800 p-2 rounded-lg mr-4">
                    <Clock className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="font-semibold">15 Minutes</p>
                    <p className="text-sm text-brand-200">Short & focused</p>
                  </div>
                </div>
                <div className="flex items-center">
                   <div className="bg-brand-800 p-2 rounded-lg mr-4">
                    <Video className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="font-semibold">Google Meet</p>
                    <p className="text-sm text-brand-200">Join from anywhere</p>
                  </div>
                </div>
                 <div className="flex items-center">
                   <div className="bg-brand-800 p-2 rounded-lg mr-4">
                    <Calendar className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="font-semibold">Live Strategy</p>
                    <p className="text-sm text-brand-200">Actionable advice</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-brand-800">
               <p className="text-sm text-brand-300 italic">"The best 15 minutes I spent on my business this year."</p>
               <p className="text-xs text-brand-400 mt-2 font-bold">- Sarah J., Real Estate Broker</p>
            </div>
          </div>

          {/* Right form side */}
          <div className="p-10 md:w-3/5 bg-white">
            <h2 className="text-2xl font-bold text-dark-900 mb-6">Select a Time</h2>
            
            {/* Calendar Placeholder */}
            <div className="border border-gray-200 rounded-xl p-8 text-center bg-gray-50 mb-6">
              <Calendar className="h-10 w-10 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Calendar Integration Placeholder</p>
              <p className="text-xs text-gray-400 mt-1">(Calendly / HubSpot embed would go here)</p>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <button className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookCall;