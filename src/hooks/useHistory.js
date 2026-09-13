import { useState, useCallback } from 'react';
import { generateId } from '../utils/calculations';

const STORAGE_KEY = 'emi-pro-history';
const MAX_HISTORY = 50;

// localStorage can throw (private mode, quota full) - history is a nice-to-have
const persist = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.warn('Could not save history:', err);
  }
};

export function useHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const save = useCallback((entry) => {
    setHistory(prev => {
      // saving the same loan twice just moves it to the top
      const same = (h) => h.amount === entry.amount && h.rate === entry.rate &&
        h.tenure === entry.tenure && h.tenureUnit === entry.tenureUnit;
      const rest = prev.filter(h => !same(h));
      const updated = [{ ...entry, id: generateId(), savedAt: new Date().toISOString() }, ...rest].slice(0, MAX_HISTORY);
      persist(updated);
      return updated;
    });
  }, []);

  const remove = useCallback((id) => {
    setHistory(prev => {
      const updated = prev.filter(h => h.id !== id);
      persist(updated);
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setHistory([]);
  }, []);

  return { history, save, remove, clearAll };
}
