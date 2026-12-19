import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'um-nav-link active' : 'um-nav-link';
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="flex min-h-screen flex-col font-sans">
      <a href="#main-content" className="um-skip-link">Zum Inhalt springen</a>
      <header className="um-header" onKeyDown={(event) => { if (event.key === "Escape") closeMenu(); }}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex h-[76px] items-center justify-between">
            <Link to="/" className="flex items-center gap-3" onClick={closeMenu} aria-label="Umsetzia Startseite">
              <img src="/umsetzia-mark.svg" alt="" aria-hidden="true" className="h-10 w-10" />
              <span className="text-[19px] font-bold tracking-[-0.04em] text-white">Umsetzia<span className="text-lime-300">.</span></span>
            </Link>
            <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
              <Link to="/" className={isActive('/')}>Startseite</Link>
              <Link to="/solutions" className={isActive('/solutions')}>Leistungen</Link>
              <Link to="/contact" className={isActive('/contact')}>Kontakt</Link>
              <Link to="/strategy-call" className="um-nav-cta">Gespräch anfragen <ArrowUpRight className="h-4 w-4" /></Link>
            </nav>
            <button type="button" className="rounded-lg p-2 text-slate-200 hover:bg-white/10 md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={isMenuOpen} aria-controls="um-mobile-navigation">{isMenuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        <nav id="um-mobile-navigation" hidden={!isMenuOpen} className="um-mobile-nav md:hidden" aria-label="Mobile Navigation"><div className="space-y-1 px-5 py-4">
          <Link to="/" onClick={closeMenu} className="block rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/5">Startseite</Link>
          <Link to="/solutions" onClick={closeMenu} className="block rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/5">Leistungen</Link>
          <Link to="/contact" onClick={closeMenu} className="block rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/5">Kontakt</Link>
          <Link to="/strategy-call" onClick={closeMenu} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-lime-300 px-4 py-3 text-sm font-bold text-slate-950">Gespräch anfragen <ArrowUpRight className="h-4 w-4" /></Link>
        </div></nav>
      </header>
      <main id="main-content" className="flex-grow" tabIndex={-1}>{children}</main>
      <footer className="um-footer py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_.7fr_.9fr]">
            <div><div className="mb-4 flex items-center gap-3"><img src="/umsetzia-mark.svg" alt="" aria-hidden="true" className="h-10 w-10" /><span className="text-xl font-bold tracking-tight text-white">Umsetzia<span className="text-lime-300">.</span></span></div><p className="max-w-sm text-sm leading-7 text-slate-400">Websites, Anfrageprozesse und praktische Automatisierung für kleine Unternehmen. Erst verstehen. Dann sinnvoll umsetzen.</p></div>
            <div><h2 className="mb-4 text-sm font-bold text-white">Entdecken</h2><ul className="space-y-3 text-sm"><li><Link to="/solutions">Leistungen</Link></li><li><Link to="/contact">Kontakt</Link></li><li><Link to="/strategy-call">Erstgespräch</Link></li></ul></div>
            <div><h2 className="mb-4 text-sm font-bold text-white">Rechtliches</h2><ul className="space-y-3 text-sm"><li><Link to="/impressum">Impressum</Link></li><li><Link to="/datenschutz">Datenschutzhinweise</Link></li><li><Link to="/bedingungen">AGB</Link></li></ul><p className="mt-4 text-xs leading-5 text-amber-200">Rechtstexte sind Entwürfe und müssen vor dem öffentlichen Geschäftsstart vervollständigt und geprüft werden.</p></div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400"><p>© {new Date().getFullYear()} Umsetzia. Keine behaupteten Kundenergebnisse oder garantierten Einsparungen.</p></div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
