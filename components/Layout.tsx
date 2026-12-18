import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot, Menu, X } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path
    ? 'font-semibold text-brand-700'
    : 'text-gray-600 transition hover:text-brand-700';

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="flex min-h-screen flex-col font-sans">
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link to="/" className="flex items-center gap-2" onClick={closeMenu} aria-label="NexusAI home">
              <span className="rounded-lg bg-brand-600 p-2"><Bot className="h-6 w-6 text-white" /></span>
              <span className="text-xl font-bold tracking-tight text-dark-900">Nexus<span className="text-brand-600">AI</span></span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
              <Link to="/" className={isActive('/')}>Home</Link>
              <Link to="/solutions" className={isActive('/solutions')}>Services</Link>
              <Link to="/contact" className={isActive('/contact')}>Contact</Link>
              <Link to="/strategy-call" className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-700">Request a call</Link>
            </nav>

            <button type="button" className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMenuOpen}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="border-t border-gray-100 bg-white md:hidden" aria-label="Mobile navigation">
            <div className="space-y-1 px-4 py-4">
              <Link to="/" onClick={closeMenu} className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-gray-50">Home</Link>
              <Link to="/solutions" onClick={closeMenu} className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-gray-50">Services</Link>
              <Link to="/contact" onClick={closeMenu} className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-gray-50">Contact</Link>
              <Link to="/strategy-call" onClick={closeMenu} className="block rounded-lg bg-brand-50 px-3 py-3 font-semibold text-brand-700">Request a call</Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-grow">{children}</main>

      <footer className="border-t border-slate-800 bg-dark-900 py-12 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Bot className="h-6 w-6 text-brand-400" />
                <span className="text-xl font-bold text-white">NexusAI</span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">Websites and practical workflow automation for small businesses in Germany. Start with one useful improvement and build from there.</p>
            </div>

            <div>
              <h2 className="mb-4 font-semibold text-white">Explore</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/solutions" className="hover:text-white">Services</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link to="/strategy-call" className="hover:text-white">Request an introductory call</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="mb-4 font-semibold text-white">Legal information</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/impressum" className="hover:text-white">Impressum</Link></li>
                <li><Link to="/datenschutz" className="hover:text-white">Privacy information</Link></li>
                <li><Link to="/bedingungen" className="hover:text-white">Terms</Link></li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-amber-200">These legal pages are draft placeholders and must be completed and reviewed before public business launch.</p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
            <p>© {new Date().getFullYear()} NexusAI. No client results or savings are claimed on this website.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
