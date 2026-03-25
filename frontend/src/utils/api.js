// All API calls go through Django backend (proxied via Vite in dev)
const API_BASE = '/api';

export const api = {
  // --- Quotes ---
  async getRandomQuote() {
    const res = await fetch(`${API_BASE}/quotes/random/`);
    if (!res.ok) throw new Error('Failed to fetch quote');
    return res.json(); // { text, author }
  },

  // --- Search ---
  async search(term) {
    const res = await fetch(`${API_BASE}/search/dictionary/?word=${encodeURIComponent(term)}`);
    if (!res.ok) {
      // fallback to wiki
      const wikiRes = await fetch(`${API_BASE}/search/wikipedia/?term=${encodeURIComponent(term)}`);
      if (!wikiRes.ok) return { error: 'No results found' };
      return wikiRes.json();
    }
    return res.json();
  },

  // --- Tasks ---
  async getTasks() {
    const res = await fetch(`${API_BASE}/tasks/`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json(); // { tasks: [...] }
  },

  async createTask(text) {
    const res = await fetch(`${API_BASE}/tasks/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error('Failed to create task');
    return res.json();
  },

  async deleteTask(id) {
    const res = await fetch(`${API_BASE}/tasks/${id}/`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete task');
    return res.json();
  },

  async toggleTask(id, completed) {
    const res = await fetch(`${API_BASE}/tasks/${id}/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    });
    if (!res.ok) throw new Error('Failed to update task');
    return res.json();
  },
};
