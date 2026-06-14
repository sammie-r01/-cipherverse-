import { useState, useCallback, useEffect } from 'react';
import {
  getHistory,
  clearHistory,
  deleteHistoryItem,
  exportHistoryAsText,
  downloadAsFile,
} from '../utils/storage';

/**
 * Custom hook for managing cipher operation history.
 * Provides CRUD operations and export functionality.
 */
export function useHistory() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = useCallback(() => {
    setIsLoading(true);
    try {
      const items = getHistory();
      setHistory(items);
    } catch (err) {
      console.error('Failed to load history:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  const deleteItem = useCallback((id) => {
    const updated = deleteHistoryItem(id);
    setHistory(updated);
  }, []);

  const exportAsText = useCallback(() => {
    const content = exportHistoryAsText();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    downloadAsFile(content, `cipherverse-history-${timestamp}.txt`);
  }, []);

  const getStats = useCallback(() => {
    const total = history.length;
    const encodes = history.filter((h) => h.type === 'encode').length;
    const decodes = history.filter((h) => h.type === 'decode').length;
    const uniqueDates = new Set(history.map((h) => new Date(h.timestamp).toDateString())).size;

    return { total, encodes, decodes, uniqueDates };
  }, [history]);

  return {
    history,
    isLoading,
    clear,
    deleteItem,
    refresh: loadHistory,
    exportAsText,
    getStats,
  };
}
