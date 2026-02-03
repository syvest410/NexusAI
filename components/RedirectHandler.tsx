import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AFFILIATE_LINKS } from '../data/affiliateLinks';
import { ArrowRight, ShieldCheck, X } from 'lucide-react';

const RedirectHandler: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(5);
  
  // Look up the full link object
  const linkData = id ? AFFILIATE_LINKS[id] : undefined;

  useEffect(() => {
    // If invalid ID, redirect back immediately
    if (!linkData) {
      navigate('/solutions');
      return;
    }

    // Auto-redirect when timer hits 0
    if (timeLeft === 0) {
      window.location.href = linkData.url;
      return;
    }

    // Decrement timer
    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [linkData, navigate, timeLeft]);

  const handleGoNow = () => {
    if (linkData) {
      window.location.href = linkData.url;
    }
  };

  const handleCancel = () => {
    navigate(-1); // Go back to previous page
  };

  if (!linkData) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 font-sans p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
        <div className="mx-auto w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mb-6">
          <ShieldCheck className="h-8 w-8 text-brand-600" />
        </div>
        
        <h2 className="text-2xl font-bold text-dark-900 mb-2">Leaving NexusAI</h2>
        <p className="text-gray-600 mb-6">
          You are being redirected to our trusted partner, <span className="font-bold text-dark-900">{linkData.name}</span>.
        </p>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-100 rounded-full h-2 mb-8 overflow-hidden relative">
          <div 
            className="bg-brand-600 h-2 rounded-full transition-all duration-1000 ease-linear absolute top-0 left-0"
            style={{ width: `${(timeLeft / 5) * 100}%` }}
          ></div>
        </div>
        
        <p className="text-sm text-gray-500 mb-6 font-medium">
          Redirecting in <span className="text-brand-600 font-bold">{timeLeft}</span> seconds...
        </p>

        <div className="flex flex-col space-y-3">
          <button 
            onClick={handleGoNow}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center justify-center shadow-lg shadow-brand-500/20"
          >
            Continue Now <ArrowRight className="ml-2 h-4 w-4" />
          </button>
          
          <button 
            onClick={handleCancel}
            className="w-full bg-white hover:bg-gray-50 text-gray-600 font-bold py-3 px-6 rounded-xl transition-colors border border-gray-200 flex items-center justify-center"
          >
            <X className="mr-2 h-4 w-4" /> Cancel
          </button>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            {linkData.description || "External Partner Link"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RedirectHandler;