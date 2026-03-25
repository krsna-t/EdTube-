# EdTube — Django + React Learning Platform

A focused study environment that combines YouTube video playback with a Pomodoro timer, task manager, and instant dictionary/Wikipedia search — rebuilt as a full-stack Django + React project.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Django 4.2+, Django REST Framework, django-cors-headers |
| **Frontend** | React 19, Vite 6, React Router 7 |
| **Styling** | Custom CSS (CSS variables, dark/light theme) |
| **Database** | SQLite (dev) — swap for PostgreSQL in production |
| **Fonts** | Sora + Space Mono (Google Fonts) |

---

## Project Structure

```
edtube/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── edtube_project/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── api/
│       ├── __init__.py
│       ├── apps.py
│       ├── models.py          # Quote, Task models
│       ├── views.py           # API endpoint handlers
│       ├── urls.py            # API routes
│       └── management/
│           └── commands/
│               └── load_quotes.py  # Seed quotes into DB
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js         # Proxies /api/* → Django
    └── src/
        ├── main.jsx
        ├── App.jsx            # Router, theme state, videoId state
        ├── index.css          # All styles (themed with CSS vars)
        ├── components/
        │   └── Navigation.jsx
        ├── hooks/
        │   └── usePomodoro.js # Pomodoro timer logic
        ├── pages/
        │   ├── Home.jsx       # Video + sidebar (search, timer, tasks)
        │   ├── Resources.jsx
        │   ├── About.jsx
        │   └── Contact.jsx
        └── utils/
            └── api.js         # All Django API calls centralized
```

---

## API Endpoints (Django)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/quotes/random/` | Random quote from DB |
| GET | `/api/quotes/` | All quotes |
| GET | `/api/search/dictionary/?word=X` | Dictionary lookup (proxied) |
| GET | `/api/search/wikipedia/?term=X` | Wikipedia summary (proxied) |
| GET | `/api/tasks/` | Get session tasks |
| POST | `/api/tasks/` | Create a task |
| PUT | `/api/tasks/<id>/` | Update a task |
| DELETE | `/api/tasks/<id>/` | Delete a task |

---

## Setup & Run

### 1. Backend

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Seed quotes database
python manage.py load_quotes

# Start Django server
python manage.py runserver
# → Running at http://localhost:8000
```

### 2. Frontend

```bash
cd frontend

# Install Node dependencies
npm install

# Start Vite dev server
npm run dev
# → Running at http://localhost:5173
```

Vite's dev proxy automatically forwards all `/api/*` requests to `http://localhost:8000`, so both servers work together seamlessly.

---

## How It Works

### Video Loading
Paste any YouTube URL (or video ID) into the navbar search bar. The frontend extracts the video ID and sets it in App-level state. The Home page renders an embedded YouTube player via `<iframe>`.

### Quotes
On page load, `Home.jsx` calls `GET /api/quotes/random/`. Django picks a random `Quote` from the database (seeded by `load_quotes` management command) and returns `{ text, author }`.

### Search
The search sidebar calls `GET /api/search/dictionary/?word=X`. Django proxies the request to the free [Dictionary API](https://api.dictionaryapi.dev/). If the word isn't found, it falls back to [Wikipedia's REST API](https://en.wikipedia.org/api/rest_v1/). This avoids browser CORS issues.

### Pomodoro Timer
Entirely frontend — the `usePomodoro` hook in `src/hooks/usePomodoro.js` manages the 25/5 minute cycle with a Web Audio API beep on completion. No server needed.

### Tasks
Created via `POST /api/tasks/` and stored in Django's database per session. Tasks persist as long as the Django session cookie is valid.

---

## Building for Production

```bash
# Build React
cd frontend
npm run build
# Output in frontend/dist/

# Serve static files via Django (optional)
# Or deploy frontend to Netlify/Vercel and backend to Railway/Heroku
```

For production, set in `settings.py`:
- `DEBUG = False`
- `SECRET_KEY` from environment variable
- `ALLOWED_HOSTS` to your domain
- Switch to PostgreSQL
- Set `CORS_ALLOWED_ORIGINS` to your frontend domain

---

## Features

- 🎬 **YouTube integration** — paste any URL to load video instantly
- 🍅 **Pomodoro timer** — 25/5 minute focus/break cycle with visual ring progress
- 🔍 **Quick search** — dictionary definitions + Wikipedia summaries
- ✅ **Study tasks** — session-persisted task list via Django backend
- 💬 **Motivational quotes** — served from Django DB, refresh anytime
- 🌙 **Dark/Light mode** — persisted in localStorage
- 📱 **Responsive** — works on mobile with hamburger menu
