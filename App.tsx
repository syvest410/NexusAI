import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import Blog from './pages/Blog';
import BookCall from './pages/BookCall';
import Contact from './pages/Contact';
import RedirectHandler from './components/RedirectHandler';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/blog" element={<Blog />} />
        {/* Wildcard for blog posts to handle future dynamic rendering */}
        <Route path="/blog/:slug" element={<Blog />} /> 
        <Route path="/case-studies" element={<Navigate to="/solutions" replace />} />
        <Route path="/strategy-call" element={<BookCall />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Cloaked Affiliate Route */}
        <Route path="/go/:id" element={<RedirectHandler />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;