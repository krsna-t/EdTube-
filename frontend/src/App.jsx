import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Resources from './pages/Resources';
import About from './pages/About';
import Contact from './pages/Contact';

const App = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [videoId, setVideoId] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  const handleVideoLoad = (id) => setVideoId(id);

  return (
    <Router>
      <div className="app" data-theme={theme}>
        <Navigation theme={theme} toggleTheme={toggleTheme} onVideoLoad={handleVideoLoad} />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home videoId={videoId} />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <div className="footer-inner">
            <span className="footer-brand">EdTube</span>
            <span className="footer-sep">·</span>
            <span className="footer-copy">© {new Date().getFullYear()} — Built by BKT ❤️</span>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
