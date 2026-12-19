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
            <Link to="/" className="flex items-center gap-2" onClick={closeMenu} aria-label="Umsetzia Startseite">
              <span className="rounded-lg bg-brand-600 p-2"><Bot className="h-6 w-6 text-white" /></span>
              <span className="text-xl font-bold tracking-tight text-dark-900">Umsetzia</span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Hauptnavigation">
              <Link to="/" className={isActive('/')}>Startseite</Link>
              <Link to="/solutions" className={isActive('/solutions')}>Leistungen</Link>
              <Link to="/contact" className={isActive('/contact')}>Kontakt</Link>
              <Link to="/strategy-call" className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-700">Gespräch anfragen</Link>
            </nav>

            <button type="button" className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={isMenuOpen}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="border-t border-gray-100 bg-white md:hidden" aria-label="Mobile Navigation">
            <div className="space-y-1 px-4 py-4">
              <Link to="/" onClick={closeMenu} className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-gray-50">Startseite</Link>
              <Link to="/solutions" onClick={closeMenu} className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-gray-50">Leistungen</Link>
              <Link to="/contact" onClick={closeMenu} className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-gray-50">Kontakt</Link>
              <Link to="/strategy-call" onClick={closeMenu} className="block rounded-lg bg-brand-50 px-3 py-3 font-semibold text-brand-700">Gespräch anfragen</Link>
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
                <span className="text-xl font-bold text-white">Umsetzia</span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">Websites und praktische Prozessautomatisierung für kleine Unternehmen in Deutschland. Wir beginnen mit einer konkreten Verbesserung und entwickeln darauf aufbauend weiter.</p>
            </div>

            <div>
              <h2 className="mb-4 font-semibold text-white">Entdecken</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/solutions" className="hover:text-white">Leistungen</Link></li>
                <li><Link to="/contact" className="hover:text-white">Kontakt</Link></li>
                <li><Link to="/strategy-call" className="hover:text-white">Erstgespräch anfragen</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="mb-4 font-semibold text-white">Rechtliches</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/impressum" className="hover:text-white">Impressum</Link></li>
                <li><Link to="/datenschutz" className="hover:text-white">Datenschutzhinweise</Link></li>
                <li><Link to="/bedingungen" className="hover:text-white">AGB</Link></li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-amber-200">Diese Rechtstexte sind Entwürfe und müssen vor dem öffentlichen Geschäftsstart vervollständigt und geprüft werden.</p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Umsetzia. Diese Website behauptet keine Kundenergebnisse oder garantierten Einsparungen.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
