import React from 'react';
import { motion } from 'framer-motion';

/**
 * History panel for browsing, searching, and managing cipher operations.
 * Supports selecting items to restore, deleting individual items,
 * clearing all history, and exporting.
 */
export default function HistoryPanel({
  history = [],
  onClear,
  onDelete,
  onExport,
  onSelect,
}) {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filtered = React.useMemo(() => {
    if (!searchTerm.trim()) return history;
    const term = searchTerm.toLowerCase();
    return history.filter(
      (item) =>
        item.input.toLowerCase().includes(term) ||
        item.output.toLowerCase().includes(term) ||
        item.type.toLowerCase().includes(term)
    );
  }, [history, searchTerm]);

  if (history.length === 0) {
    return (
      <div className="py-6 text-center">
        <svg className="w-10 h-10 mx-auto text-gray-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-sm font-mono text-gray-500">No history yet</p>
        <p className="text-xs font-mono text-gray-600 mt-1">
          Encode or decode some text to see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="py-4">
      {/* Search */}
      <div className="relative mb-3">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search history..."
          className="w-full bg-cyber-black/50 border border-white/5 rounded-lg pl-9 pr-3 py-2 text-xs font-mono text-cyber-white placeholder-gray-600 focus:outline-none focus:border-cyber-blue/30 transition-colors"
        />
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* History items */}
      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <p className="text-xs font-mono text-gray-600 text-center py-4">
            No matching results.
          </p>
        ) : (
          filtered.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group glass rounded-lg p-3 cursor-pointer hover:bg-white/[0.08] transition-all duration-200"
              onClick={() => onSelect?.(item)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded ${
                        item.type === 'encode'
                          ? 'bg-cyber-blue/20 text-cyber-blue'
                          : 'bg-cyber-purple/20 text-cyber-purple'
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="text-[10px] font-mono text-gray-600">
                      Shift: {item.shift}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-gray-400 truncate">
                    &quot;{item.input}&quot;
                  </p>
                  <p className="text-[11px] font-mono text-cyber-green truncate mt-0.5">
                    &rarr; {item.output}
                  </p>
                  <p className="text-[10px] font-mono text-gray-600 mt-1">
                    {new Date(item.timestamp).toLocaleString()}
                  </p>
                </div>

                {/* Delete button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.(item.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-cyber-red/10 text-gray-600 hover:text-cyber-red transition-all duration-200"
                  title="Delete entry"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5">
        <button
          onClick={onClear}
          className="flex-1 text-[10px] font-mono text-gray-600 hover:text-cyber-red transition-colors py-1.5 rounded hover:bg-cyber-red/5"
        >
          Clear All
        </button>
        <span className="text-gray-700">|</span>
        <button
          onClick={onExport}
          className="flex-1 text-[10px] font-mono text-gray-600 hover:text-cyber-blue transition-colors py-1.5 rounded hover:bg-cyber-blue/5"
        >
          Export TXT
        </button>
      </div>
    </div>
  );
}
