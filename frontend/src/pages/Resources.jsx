import React, { useState } from 'react';

const resources = [
  {
    category: 'Learning Platforms',
    emoji: '🎓',
    items: [
      { title: 'Khan Academy', desc: 'Free courses, lessons & practice for all subjects', url: 'https://www.khanacademy.org' },
      { title: 'Coursera', desc: 'Online courses from top universities & companies', url: 'https://www.coursera.org' },
      { title: 'edX', desc: 'Free courses from leading global universities', url: 'https://www.edx.org' },
      { title: 'MIT OpenCourseWare', desc: 'Free access to all MIT course materials', url: 'https://ocw.mit.edu' },
      { title: 'Udemy', desc: 'Expert-led courses in virtually any field', url: 'https://www.udemy.com' },
    ],
  },
  {
    category: 'Study Tools',
    emoji: '🛠️',
    items: [
      { title: 'Quizlet', desc: 'Create & study with digital flashcards', url: 'https://quizlet.com' },
      { title: 'Anki', desc: 'Spaced-repetition flashcard system', url: 'https://apps.ankiweb.net' },
      { title: 'Wolfram Alpha', desc: 'Computational knowledge engine for math & science', url: 'https://www.wolframalpha.com' },
      { title: 'Notion', desc: 'All-in-one workspace for notes & collaboration', url: 'https://www.notion.so' },
      { title: 'Obsidian', desc: 'Local-first knowledge base & note-taking', url: 'https://obsidian.md' },
    ],
  },
  {
    category: 'Research & References',
    emoji: '🔬',
    items: [
      { title: 'Google Scholar', desc: 'Search scholarly literature & academic papers', url: 'https://scholar.google.com' },
      { title: 'JSTOR', desc: 'Digital library of academic journals & books', url: 'https://www.jstor.org' },
      { title: 'ResearchGate', desc: 'Professional network for scientists & researchers', url: 'https://www.researchgate.net' },
      { title: 'Semantic Scholar', desc: 'AI-powered research tool for academic papers', url: 'https://www.semanticscholar.org' },
    ],
  },
  {
    category: 'Productivity Tools',
    emoji: '⚡',
    items: [
      { title: 'Forest', desc: 'Stay focused & plant real trees while studying', url: 'https://www.forestapp.cc' },
      { title: 'Todoist', desc: 'Powerful to-do list & task manager', url: 'https://todoist.com' },
      { title: 'RescueTime', desc: 'Track digital habits & boost productivity', url: 'https://www.rescuetime.com' },
      { title: 'Focus@Will', desc: 'Music scientifically designed to boost focus', url: 'https://www.focusatwill.com' },
    ],
  },
  {
    category: 'Math & Science',
    emoji: '🔭',
    items: [
      { title: 'Desmos', desc: 'Free, powerful online graphing calculator', url: 'https://www.desmos.com' },
      { title: 'GeoGebra', desc: 'Interactive mathematics & science software', url: 'https://www.geogebra.org' },
      { title: 'Brilliant', desc: 'Learn math & science through problem-solving', url: 'https://brilliant.org' },
      { title: 'PhET Simulations', desc: 'Interactive science & math simulations', url: 'https://phet.colorado.edu' },
    ],
  },
  {
    category: 'Language Learning',
    emoji: '🌍',
    items: [
      { title: 'Duolingo', desc: 'Gamified free language learning platform', url: 'https://www.duolingo.com' },
      { title: 'Memrise', desc: 'Language learning with spaced repetition', url: 'https://www.memrise.com' },
      { title: 'Anki (Languages)', desc: 'Build custom language flashcard decks', url: 'https://apps.ankiweb.net' },
      { title: 'LingoDeer', desc: 'Asian language learning — Japanese, Korean, Chinese', url: 'https://www.lingodeer.com' },
    ],
  },
];

const Resources = () => {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="resources-page">
      {!dismissed && (
        <div className="banner-overlay">
          <div className="banner-card">
            <button className="banner-close" onClick={() => setDismissed(true)}>×</button>
            <div className="banner-emoji">🚧</div>
            <h2 className="banner-title">Plot Twist: Still Building!</h2>
            <p className="banner-body">
              Warning: Side effects of these resources may include becoming too smart for your own good.
              Loading speed powered by coffee v2.0.
            </p>
            <div className="banner-progress">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '60%' }} />
              </div>
              <span className="progress-label">60% complete — caffeine levels nominal ☕</span>
            </div>
            <button className="btn-primary" onClick={() => setDismissed(true)}>
              Show me what's ready →
            </button>
          </div>
        </div>
      )}

      <div className="resources-header">
        <h1 className="page-title">Learning Resources</h1>
        <p className="page-subtitle">Handpicked tools to supercharge your studies</p>
      </div>

      <div className="resources-grid">
        {resources.map((cat, i) => (
          <div key={i} className="resource-card">
            <div className="resource-card-header">
              <span className="resource-emoji">{cat.emoji}</span>
              <h2 className="resource-category">{cat.category}</h2>
            </div>
            <ul className="resource-list">
              {cat.items.map((item, j) => (
                <li key={j}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <div className="resource-link-content">
                      <span className="resource-link-title">{item.title}</span>
                      <span className="resource-link-desc">{item.desc}</span>
                    </div>
                    <svg className="resource-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
