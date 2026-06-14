import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import HistoryPanel from '../playground/HistoryPanel';
import CipherWheel from '../playground/CipherWheel';
import { useCipher } from '../../hooks/useCipher';
import { useHistory } from '../../hooks/useHistory';
import { downloadAsFile } from '../../utils/storage';

/**
 * Live Playground section — the main interactive area where users
 * can encode/decode text, adjust shift, see results, and manage history.
 */
export default function LivePlayground() {
  const {
    input, setInput,
    output, setOutput,
    shift, setShift,
    error,
    isProcessing,
    handleEncode, handleDecode,
    clear, swapInputOutput,
    shiftMap,
  } = useCipher();

  const { history, clear: clearHistory, deleteItem, exportAsText } = useHistory();

  const [showHistory, setShowHistory] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('encode');

  const handleCopy = useCallback(async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = output;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [output]);

  const handleDownload = useCallback(() => {
    if (!output) return;
    downloadAsFile(output, `cipherverse-output-${Date.now()}.txt`);
  }, [output]);

  return (
    <section id="playground" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyber-blue/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-cyber font-bold mb-4">
            <span className="cyber-gradient-text">Live Playground</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg max-w-2xl mx-auto">
            Experiment with the Caesar Cipher in real-time. Encode, decode,
            and watch your text transform instantly.
          </p>
          <div className="w-24 h-1 cyber-gradient rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Main control panel */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tab selector */}
            <div className="flex gap-2 bg-cyber-dark/50 rounded-xl p-1.5 border border-white/5">
              {['encode', 'decode'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2.5 px-4 rounded-lg font-mono text-sm font-semibold transition-all duration-300 capitalize ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white shadow-lg'
                      : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Input */}
            <GlassCard hoverable={false}>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-mono text-cyber-blue uppercase tracking-wider">
                  Input Text
                </label>
                <button
                  onClick={clear}
                  className="text-xs font-mono text-gray-500 hover:text-cyber-pink transition-colors"
                >
                  Clear
                </button>
              </div>
              <textarea
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setOutput('');
                }}
                placeholder="Type or paste your text here..."
                rows={4}
                className="w-full bg-cyber-black/50 border border-white/10 rounded-lg px-4 py-3 text-cyber-white placeholder-gray-600 font-mono text-sm focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/20 transition-all duration-300 resize-none"
                aria-label="Input text for cipher operations"
              />

              {/* Shift controls */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-cyber-purple uppercase tracking-wider mb-2">
                    Shift Amount
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="1"
                      max="25"
                      value={shift}
                      onChange={(e) => {
                        setShift(Number(e.target.value));
                        setOutput('');
                      }}
                      className="flex-1 accent-cyber-blue h-1.5 bg-cyber-gray rounded-lg appearance-none cursor-pointer"
                      aria-label="Shift amount slider"
                    />
                    <span className="text-lg font-cyber font-bold text-cyber-blue min-w-[3ch] text-center">
                      {shift}
                    </span>
                  </div>
                </div>
                <div className="flex items-end gap-2">
                  <button
                    onClick={handleEncode}
                    disabled={!input.trim() || isProcessing}
                    className="cyber-btn-primary flex-1 py-3 text-sm"
                  >
                    {isProcessing ? 'Processing...' : 'Encode'}
                  </button>
                  <button
                    onClick={handleDecode}
                    disabled={!input.trim() || isProcessing}
                    className="cyber-btn-secondary flex-1 py-3 text-sm"
                  >
                    {isProcessing ? 'Processing...' : 'Decode'}
                  </button>
                </div>
              </div>
            </GlassCard>

            {/* Output */}
            <GlassCard hoverable={false}>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-mono text-cyber-green uppercase tracking-wider">
                  Output Result
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    disabled={!output}
                    className="text-xs font-mono text-gray-500 hover:text-cyber-blue transition-colors disabled:opacity-30 flex items-center gap-1"
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <>
                        <svg className="w-3.5 h-3.5 text-cyber-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Copied!
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    disabled={!output}
                    className="text-xs font-mono text-gray-500 hover:text-cyber-purple transition-colors disabled:opacity-30 flex items-center gap-1"
                    title="Download as text file"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download
                  </button>
                  <button
                    onClick={swapInputOutput}
                    disabled={!output}
                    className="text-xs font-mono text-gray-500 hover:text-cyber-yellow transition-colors disabled:opacity-30 flex items-center gap-1"
                    title="Swap input and output"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    Swap
                  </button>
                </div>
              </div>
              <div className="min-h-[80px] bg-cyber-black/50 border border-white/5 rounded-lg px-4 py-3 font-mono text-sm">
                {error ? (
                  <p className="text-cyber-red">{error}</p>
                ) : output ? (
                  <p className="text-cyber-green break-all">{output}</p>
                ) : (
                  <p className="text-gray-600 italic">
                    Results will appear here...
                  </p>
                )}
              </div>

              {/* Stats */}
              {output && (
                <div className="mt-3 flex gap-4 text-xs font-mono text-gray-500">
                  <span>Length: {output.length} chars</span>
                  <span>Shift: {shift}</span>
                </div>
              )}
            </GlassCard>
          </div>

          {/* Side panel - Cipher Wheel & History */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mini Cipher Wheel */}
            <div className="hidden md:block">
              <CipherWheel shift={shift} shiftMap={shiftMap} />
            </div>

            {/* History Toggle */}
            <GlassCard hoverable={false}>
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="w-full flex items-center justify-between"
              >
                <div>
                  <h3 className="text-sm font-cyber text-white">History</h3>
                  <p className="text-xs font-mono text-gray-500 mt-1">
                    {history.length} operation{history.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <motion.svg
                  animate={{ rotate: showHistory ? 180 : 0 }}
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {showHistory && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <HistoryPanel
                      history={history}
                      onClear={clearHistory}
                      onDelete={deleteItem}
                      onExport={exportAsText}
                      onSelect={(item) => {
                        setInput(item.input);
                        setOutput(item.output);
                        setShift(item.shift);
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
