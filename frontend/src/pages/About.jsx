import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: '🎬',
    title: 'YouTube Integration',
    desc: 'Load any YouTube video directly — no distractions, no rabbit holes, just content.',
  },
  {
    icon: '🍅',
    title: 'Pomodoro Timer',
    desc: 'Built-in 25/5 Pomodoro timer keeps study sessions structured and breaks intentional.',
  },
  {
    icon: '🔍',
    title: 'Instant Search',
    desc: 'Look up words (dictionary) or topics (Wikipedia) without leaving your study session.',
  },
  {
    icon: '✅',
    title: 'Study Tasks',
    desc: 'Track what you need to get done today — synced via Django backend across your session.',
  },
  {
    icon: '💬',
    title: 'Motivational Quotes',
    desc: 'A random quote from our database greets you whenever there\'s no video loaded.',
  },
  {
    icon: '🌙',
    title: 'Dark & Light Mode',
    desc: 'Study at 2am or in bright sunlight — your eyes will thank you.',
  },
];

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1 className="about-title">About EdTube</h1>
        <p className="about-lead">
          A focused learning environment that keeps you on track — built because YouTube alone definitely won't.
        </p>
      </div>

      <div className="about-section">
        <div className="about-card">
          <h2 className="section-title">Our Mission</h2>
          <p>
            EdTube was built to create an optimal learning environment that combines the power of YouTube
            educational content with proven study techniques. We believe in making learning more engaging,
            productive, and accessible to everyone.
          </p>
        </div>
      </div>

      <div className="about-section">
        <h2 className="section-title centered">What We Offer</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section">
        <div className="about-card story-card">
          <h2 className="section-title">The Story</h2>
          <p>
            EdTube exists because — let's be real — I start a YouTube lecture, and next thing I know, I'm
            deep into a "Sydney Sweeney's Best Looks" montage or some algorithm rabbit hole. That's when
            I realized: this ain't studying.
          </p>
          <p>
            So I built a tool to keep myself (and, honestly, everyone else) actually learning instead of
            accidentally becoming a pop culture expert. Now EdTube is a full-stack project: Django on the
            back, React on the front, and your attention span somewhere in the middle.
          </p>
          <p>
            The goal? Less <em>"Where is Megan Fox now?"</em> and more <em>"Oh damn, I actually learned something."</em>
          </p>
        </div>
      </div>

      <div className="about-section">
        <div className="about-card">
          <h2 className="section-title">Tech Stack</h2>
          <div className="stack-list">
            {[
              { layer: 'Backend', tech: 'Django + Django REST Framework', detail: 'Python-powered API: quotes, search proxy, session tasks' },
              { layer: 'Frontend', tech: 'React 19 + Vite', detail: 'Fast, modern SPA with React Router' },
              { layer: 'Styling', tech: 'Custom CSS', detail: 'CSS variables for theming, no framework needed' },
              { layer: 'Database', tech: 'SQLite (dev) / PostgreSQL (prod)', detail: 'Stores quotes & session-based tasks' },
              { layer: 'Proxy', tech: 'Vite Dev Server', detail: '/api/* proxied to Django in development' },
            ].map((s, i) => (
              <div key={i} className="stack-item">
                <span className="stack-layer">{s.layer}</span>
                <span className="stack-tech">{s.tech}</span>
                <span className="stack-detail">{s.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-section">
        <div className="about-card">
          <h2 className="section-title">Get Started</h2>
          <ol className="getting-started-list">
            <li>Paste a YouTube video URL in the navbar search bar</li>
            <li>Use the Pomodoro timer to structure 25-minute study sessions</li>
            <li>Look up any word or topic using the quick search panel</li>
            <li>Add tasks to stay on top of what you need to cover</li>
            <li>Take your 5-minute break — you earned it</li>
          </ol>
        </div>
      </div>

      <div className="about-cta">
        <p>Have suggestions or found a bug?</p>
        <Link to="/contact" className="btn-primary">Contact Us →</Link>
      </div>
    </div>
  );
};

export default About;
