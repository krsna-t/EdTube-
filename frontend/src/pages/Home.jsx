import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { usePomodoro } from '../hooks/usePomodoro';

const Home = ({ videoId }) => {
  // Video
  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : null;

  // Quote
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [quoteLoading, setQuoteLoading] = useState(true);

  // Search
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Tasks
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState('');
  const [tasksLoading, setTasksLoading] = useState(true);

  // Pomodoro
  const pomodoro = usePomodoro();

  // Load quote from Django
  useEffect(() => {
    api.getRandomQuote()
      .then(setQuote)
      .catch(() => setQuote({ text: 'The beautiful thing about learning is that no one can take it away from you.', author: 'B.B. King' }))
      .finally(() => setQuoteLoading(false));
  }, []);

  // Load tasks from Django
  useEffect(() => {
    api.getTasks()
      .then(data => setTasks(data.tasks || []))
      .catch(() => setTasks([]))
      .finally(() => setTasksLoading(false));
  }, []);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!searchTerm.trim()) return;
    setIsSearching(true);
    setSearchResults(null);
    try {
      const result = await api.search(searchTerm.trim());
      setSearchResults(result);
    } catch {
      setSearchResults({ error: 'No results found' });
    }
    setIsSearching(false);
  };

  const handleAddTask = async (e) => {
    e?.preventDefault();
    if (!taskInput.trim()) return;
    try {
      const task = await api.createTask(taskInput.trim());
      setTasks(prev => [task, ...prev]);
      setTaskInput('');
    } catch {
      // fallback: local only
      setTasks(prev => [{ id: Date.now(), text: taskInput.trim(), completed: false }, ...prev]);
      setTaskInput('');
    }
  };

  const handleDeleteTask = async (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    try { await api.deleteTask(id); } catch (_) {}
  };

  const handleToggleTask = async (id, completed) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    try { await api.toggleTask(id, !completed); } catch (_) {}
  };

  const refreshQuote = () => {
    setQuoteLoading(true);
    api.getRandomQuote()
      .then(setQuote)
      .catch(() => {})
      .finally(() => setQuoteLoading(false));
  };

  const progressDeg = pomodoro.progress * 360;

  return (
    <div className="home-page">
      <div className="home-layout">
        {/* === LEFT: Video + Quote === */}
        <div className="video-col">
          {embedUrl ? (
            <div className="video-wrapper">
              <iframe
                src={embedUrl}
                title="YouTube video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="video-placeholder">
              <div className="placeholder-inner">
                <div className="placeholder-icon">
                  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
                    <path d="M30 27L57 40L30 53V27Z" fill="currentColor" opacity="0.6" />
                  </svg>
                </div>
                {quoteLoading ? (
                  <p className="placeholder-hint">Loading quote…</p>
                ) : (
                  <div className="inline-quote">
                    <p className="inline-quote-text">"{quote.text}"</p>
                    <p className="inline-quote-author">— {quote.author}</p>
                    <button className="quote-refresh-btn" onClick={refreshQuote} title="New quote">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M23 4v6h-6M1 20v-6h6" />
                        <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
                      </svg>
                    </button>
                  </div>
                )}
                <p className="placeholder-hint">Paste a YouTube URL in the navbar to start studying</p>
              </div>
            </div>
          )}
        </div>

        {/* === RIGHT: Sidebar === */}
        <aside className="sidebar">
          {/* Search Card */}
          <div className="card">
            <h2 className="card-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              Quick Search
            </h2>
            <form className="search-form" onSubmit={handleSearch}>
              <input
                className="text-input"
                type="text"
                placeholder="Word or topic…"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              <button className="btn-primary" type="submit" disabled={isSearching}>
                {isSearching ? '…' : 'Search'}
              </button>
            </form>

            {searchResults && (
              <div className="search-results">
                <button className="close-btn" onClick={() => { setSearchResults(null); setSearchTerm(''); }}>×</button>
                {searchResults.error ? (
                  <p className="search-error">{searchResults.error}</p>
                ) : searchResults.type === 'dictionary' ? (
                  <div className="dict-results">
                    {searchResults.results?.slice(0, 1).map((entry, i) => (
                      <div key={i}>
                        <div className="dict-word">{entry.word}</div>
                        {entry.phonetics?.[0]?.text && (
                          <div className="dict-phonetic">{entry.phonetics[0].text}</div>
                        )}
                        {entry.meanings?.slice(0, 2).map((m, mi) => (
                          <div key={mi} className="dict-meaning">
                            <span className="dict-pos">{m.partOfSpeech}</span>
                            {m.definitions?.slice(0, 2).map((d, di) => (
                              <div key={di}>
                                <p className="dict-def">{d.definition}</p>
                                {d.example && <p className="dict-ex">"{d.example}"</p>}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="wiki-result">
                    <div className="wiki-title">{searchResults.title}</div>
                    {searchResults.thumbnail && (
                      <img src={searchResults.thumbnail} alt={searchResults.title} className="wiki-img" />
                    )}
                    <p className="wiki-extract">{searchResults.extract}</p>
                    <a href={searchResults.url} target="_blank" rel="noopener noreferrer" className="wiki-link">
                      Read on Wikipedia
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Pomodoro Card */}
          <div className="card">
            <h2 className="card-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              Pomodoro Timer
            </h2>
            <div className="pomodoro">
              <div className="pomodoro-ring-wrap">
                <svg className="pomodoro-ring" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" className="ring-track" />
                  <circle
                    cx="60" cy="60" r="52"
                    className={`ring-fill ${pomodoro.isBreak ? 'ring-break' : 'ring-focus'}`}
                    strokeDasharray={`${2 * Math.PI * 52}`}
                    strokeDashoffset={`${2 * Math.PI * 52 * (1 - pomodoro.progress)}`}
                    transform="rotate(-90 60 60)"
                  />
                </svg>
                <div className="pomodoro-center">
                  <div className="pomodoro-time">{pomodoro.formatted}</div>
                  <div className={`pomodoro-mode ${pomodoro.isBreak ? 'mode-break' : 'mode-focus'}`}>
                    {pomodoro.isBreak ? 'Break' : 'Focus'}
                  </div>
                </div>
              </div>
              <div className="pomodoro-sessions">Session #{pomodoro.sessions + 1}</div>
              <div className="pomodoro-controls">
                {!pomodoro.isRunning ? (
                  <button className="btn-primary" onClick={pomodoro.start}>Start</button>
                ) : (
                  <button className="btn-warning" onClick={pomodoro.pause}>Pause</button>
                )}
                <button className="btn-secondary" onClick={pomodoro.reset}>Reset</button>
              </div>
            </div>
          </div>

          {/* Tasks Card */}
          <div className="card">
            <h2 className="card-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
              Study Tasks
            </h2>
            <form className="task-form" onSubmit={handleAddTask}>
              <input
                className="text-input"
                type="text"
                placeholder="Add a task…"
                value={taskInput}
                onChange={e => setTaskInput(e.target.value)}
              />
              <button className="btn-primary" type="submit">Add</button>
            </form>
            <div className="task-list">
              {tasksLoading ? (
                <p className="tasks-loading">Loading…</p>
              ) : tasks.length === 0 ? (
                <p className="tasks-empty">No tasks yet. Stay productive!</p>
              ) : (
                tasks.map(task => (
                  <div key={task.id} className={`task-item${task.completed ? ' done' : ''}`}>
                    <button
                      className="task-check"
                      onClick={() => handleToggleTask(task.id, task.completed)}
                      aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                    >
                      {task.completed ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/></svg>
                      )}
                    </button>
                    <span className="task-text">{task.text}</span>
                    <button
                      className="task-delete"
                      onClick={() => handleDeleteTask(task.id)}
                      aria-label="Delete task"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Home;
