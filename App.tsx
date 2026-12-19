import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import DemoHandwerk from './pages/DemoHandwerk';
import DemoAnfragen from './pages/DemoAnfragen';
import DemoAutomation from './pages/DemoAutomation';
import DemoWebsiteStarter from './pages/DemoWebsiteStarter';
import BookCall from './pages/BookCall';
import Contact from './pages/Contact';
import LegalPage from './pages/Legal';

const App: React.FC = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/demo/handwerk" element={<DemoHandwerk />} />
      <Route path="/demo/anfragen" element={<DemoAnfragen />} />
      <Route path="/demo/automation" element={<DemoAutomation />} />
      <Route path="/demo/website-starter" element={<DemoWebsiteStarter />} />
      <Route path="/blog/*" element={<Navigate to="/solutions" replace />} />
      <Route path="/case-studies" element={<Navigate to="/solutions" replace />} />
      <Route path="/strategy-call" element={<BookCall />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/impressum" element={<LegalPage page="imprint" />} />
      <Route path="/datenschutz" element={<LegalPage page="privacy" />} />
      <Route path="/bedingungen" element={<LegalPage page="terms" />} />
      <Route path="/go/*" element={<Navigate to="/solutions" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Router>
);

export default App;
