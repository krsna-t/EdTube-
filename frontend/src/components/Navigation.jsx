import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navigation = ({ theme, toggleTheme, onVideoLoad }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [videoUrl, setVideoUrl] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setVideoUrl('');
    setMenuOpen(false);
  }, [location.pathname]);

  const extractVideoId = (url) => {
    try {
      const u = new URL(url);
      if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('?')[0];
      if (u.hostname.includes('youtube.com')) return u.searchParams.get('v');
    } catch (_) {}
    // Try plain video ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(url.trim())) return url.trim();
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = extractVideoId(videoUrl);
    if (id) {
      if (location.pathname !== '/') navigate('/');
      onVideoLoad(id);
      setVideoUrl('');
    } else {
      alert('Please enter a valid YouTube URL or video ID');
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/resources', label: 'Resources' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Brand */}
        <Link className="nav-brand" to="/">
          <svg className="brand-logo" viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="160" height="100" rx="20" fill="#e63946" />
            <g transform="translate(40, 12)">
              <path d="M10,8 L40,8 L40,76 L10,76 C5,76 5,8 10,8" fill="#fff" opacity="0.95" />
              <path d="M70,8 L40,8 L40,76 L70,76 C75,76 75,8 70,8" fill="#fff" opacity="0.95" />
              <path d="M40,8 L40,76" stroke="#2ec4b6" strokeWidth="3" strokeLinecap="round" />
              <path d="M15,24 L35,24 M15,40 L35,40 M15,56 L35,56" stroke="#ddd" strokeWidth="1.5" />
              <path d="M45,24 L65,24 M45,40 L65,40 M45,56 L65,56" stroke="#ddd" strokeWidth="1.5" />
            </g>
          </svg>
          <span className="brand-name">EdTube</span>
        </Link>

        {/* URL Input — desktop */}
        <form className="nav-search" onSubmit={handleSubmit}>
          <input
            type="text"
            className="nav-input"
            placeholder="Paste YouTube URL or video ID…"
            value={videoUrl}
            onChange={e => setVideoUrl(e.target.value)}
          />
          <button type="submit" className="nav-load-btn">Load</button>
        </form>

        {/* Desktop links */}
        <ul className="nav-links">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`nav-link${location.pathname === to ? ' active' : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Theme toggle */}
        <button
          className="theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          )}
        </button>

        {/* Hamburger */}
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {/* Mobile URL form */}
        <form className="mobile-search" onSubmit={handleSubmit}>
          <input
            type="text"
            className="nav-input"
            placeholder="Paste YouTube URL…"
            value={videoUrl}
            onChange={e => setVideoUrl(e.target.value)}
          />
          <button type="submit" className="nav-load-btn">Load</button>
        </form>

        <ul className="mobile-links">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`nav-link${location.pathname === to ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button className="mobile-theme-btn" onClick={() => { toggleTheme(); setMenuOpen(false); }}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
