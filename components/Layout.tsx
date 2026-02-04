import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bot, ShieldCheck, TrendingUp, BookOpen } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-brand-600 font-semibold' : 'text-gray-600 hover:text-brand-600';

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-brand-600 p-2 rounded-lg">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-dark-900 tracking-tight">Nexus<span className="text-brand-600">AI</span></span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center">
              <Link to="/" className={isActive('/')}>Home</Link>
              <Link to="/solutions" className={isActive('/solutions')}>Solutions</Link>
              <Link to="/case-studies" className={isActive('/case-studies')}>Results</Link>
              <Link to="/blog" className={isActive('/blog')}>Knowledge Hub</Link>
              <Link 
                to="/strategy-call" 
                className="bg-brand-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brand-900 transition-colors shadow-lg shadow-brand-500/20"
              >
                Book Strategy Call
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/" className="block py-3 text-base font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/solutions" className="block py-3 text-base font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>Solutions</Link>
              <Link to="/case-studies" className="block py-3 text-base font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>Results</Link>
              <Link to="/blog" className="block py-3 text-base font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>Knowledge Hub</Link>
              <Link to="/strategy-call" className="block py-3 text-base font-medium text-brand-600" onClick={() => setIsMenuOpen(false)}>Book Strategy Call</Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Compliance Footer */}
      <footer className="bg-dark-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center space-x-2 mb-4">
                <Bot className="h-6 w-6 text-brand-500" />
                <span className="text-xl font-bold text-white tracking-tight">NexusAI</span>
              </div>
              <p className="text-sm text-slate-400">
                Helping businesses scale operations and reduce overhead through proven AI automation frameworks.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/solutions" className="hover:text-white transition">CRM Automation</Link></li>
                <li><Link to="/solutions" className="hover:text-white transition">Support Chatbots</Link></li>
                <li><Link to="/solutions" className="hover:text-white transition">Sales Workflows</Link></li>
              </ul>
            </div>

             <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/blog" className="hover:text-white transition">Blog</Link></li>
                <li><Link to="/case-studies" className="hover:text-white transition">Case Studies</Link></li>
                <li><Link to="/tools" className="hover:text-white transition">Tools Comparison</Link></li>
                <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal & Compliance</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition">Terms of Service</Link></li>
                <li><Link to="/disclaimer" className="hover:text-white transition">Earnings Disclaimer</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 mt-8 text-xs text-slate-500 text-center">
            <p className="mb-2">
              DISCLAIMER: Results vary based on industry, implementation speed, and existing infrastructure. 
              We do not guarantee specific income results. All testimonials are real client examples.
            </p>
            <p>&copy; {new Date().getFullYear()} NexusAI Automation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;