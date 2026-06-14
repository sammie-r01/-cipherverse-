/**
 * Local storage utilities for persisting user data.
 * Stores cipher history, preferences, and settings.
 */

const STORAGE_KEYS = {
  HISTORY: 'cipherverse_history',
  PREFERENCES: 'cipherverse_preferences',
};

/**
 * Generate a unique ID for history entries.
 * Works in all browser environments (including non-HTTPS).
 */
function generateId() {
  try {
    return self.crypto.randomUUID();
  } catch {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 9) + Math.random().toString(36).slice(2, 6);
  }
}

/**
 * Get the maximum number of history items to store.
 */
const MAX_HISTORY_ITEMS = 50;

/**
 * Save an operation to the history.
 * @param {{type: 'encode'|'decode', input: string, output: string, shift: number, timestamp: string}} entry
 * @returns {Array} Updated history array.
 */
export function saveToHistory(entry) {
  const history = getHistory();
  const updated = [
    { ...entry, timestamp: entry.timestamp || new Date().toISOString(), id: generateId() },
    ...history,
  ].slice(0, MAX_HISTORY_ITEMS);

  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save history to localStorage:', e.message);
  }

  return updated;
}

/**
 * Retrieve the full operation history.
 * @returns {Array} History array.
 */
export function getHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('Failed to read history from localStorage:', e.message);
    return [];
  }
}

/**
 * Clear the entire operation history.
 */
export function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (e) {
    console.warn('Failed to clear history:', e.message);
  }
}

/**
 * Delete a single history item by ID.
 * @param {string} id - The ID of the history entry to delete.
 * @returns {Array} Updated history array.
 */
export function deleteHistoryItem(id) {
  const history = getHistory();
  const updated = history.filter((item) => item.id !== id);

  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to update history:', e.message);
  }

  return updated;
}

/**
 * Save user preferences.
 * @param {Object} prefs - Preferences object.
 */
export function savePreferences(prefs) {
  try {
    const existing = getPreferences();
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify({ ...existing, ...prefs }));
  } catch (e) {
    console.warn('Failed to save preferences:', e.message);
  }
}

/**
 * Retrieve user preferences.
 * @returns {Object} Preferences object.
 */
export function getPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
    return raw ? JSON.parse(raw) : { darkMode: true, defaultShift: 3 };
  } catch (e) {
    console.warn('Failed to read preferences:', e.message);
    return { darkMode: true, defaultShift: 3 };
  }
}

/**
 * Export history as a downloadable text file.
 * @returns {string} Formatted text content of all history entries.
 */
export function exportHistoryAsText() {
  const history = getHistory();
  if (history.length === 0) return 'No history available.\n';

  const lines = history.map((entry, index) => {
    const date = new Date(entry.timestamp).toLocaleString();
    return `[${index + 1}] ${date}
  Type:   ${entry.type.toUpperCase()}
  Shift:  ${entry.shift}
  Input:  "${entry.input}"
  Output: "${entry.output}"
  ${'-'.repeat(50)}`;
  });

  return `CipherVerse - Operation History
${'='.repeat(50)}
Total Operations: ${history.length}
${'='.repeat(50)}\n\n${lines.join('\n\n')}\n`;
}

/**
 * Download content as a text file.
 * @param {string} content - Text content to download.
 * @param {string} filename - Desired filename.
 */
export function downloadAsFile(content, filename) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
