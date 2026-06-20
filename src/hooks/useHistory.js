import { useState, useCallback } from 'react';
import { generateId } from '../utils/calculations';

const STORAGE_KEY = 'emi-pro-history';
const MAX_HISTORY = 50;

export function useHistory() {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const save = useCallback((entry) => {
    setHistory(prev => {
      const updated = [{ ...entry, id: generateId(), savedAt: new Date().toISOString() }, ...prev].slice(0, MAX_HISTORY);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const remove = useCallback((id) => {
    setHistory(prev => {
      const updated = prev.filter(h => h.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  }, []);

  return { history, save, remove, clearAll };
}
