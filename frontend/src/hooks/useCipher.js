import { useState, useCallback, useMemo } from 'react';
import { encode, decode, bruteForceDecode, generateShiftMap } from '../utils/caesarCipher';
import { saveToHistory } from '../utils/storage';

/**
 * Custom hook for Caesar Cipher operations.
 * Manages input/output state, shift value, and provides encode/decode actions.
 */
export function useCipher() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [shift, setShift] = useState(3);
  const [mode, setMode] = useState('encode'); // 'encode' | 'decode'
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const process = useCallback(
    (type) => {
      if (!input.trim()) {
        setError('Please enter some text to process.');
        setOutput('');
        return;
      }

      setIsProcessing(true);
      setError('');

      try {
        let result;
        if (type === 'encode') {
          result = encode(input, shift);
        } else {
          result = decode(input, shift);
        }

        setOutput(result);
        setMode(type);

        // Save to history
        saveToHistory({
          type,
          input,
          output: result,
          shift,
        });
      } catch (err) {
        setError(`Failed to ${type} text: ${err.message}`);
        setOutput('');
      } finally {
        setIsProcessing(false);
      }
    },
    [input, shift]
  );

  const handleEncode = useCallback(() => process('encode'), [process]);
  const handleDecode = useCallback(() => process('decode'), [process]);

  const handleBruteForce = useCallback(() => {
    if (!input.trim()) {
      setError('Please enter some text to brute-force.');
      return [];
    }
    setError('');
    return bruteForceDecode(input);
  }, [input]);

  const clear = useCallback(() => {
    setInput('');
    setOutput('');
    setError('');
  }, []);

  const swapInputOutput = useCallback(() => {
    if (output) {
      setInput(output);
      setOutput('');
    }
  }, [output]);

  const shiftMap = useMemo(() => generateShiftMap(shift), [shift]);

  return {
    input,
    setInput,
    output,
    setOutput,
    shift,
    setShift,
    mode,
    setMode,
    error,
    setError,
    isProcessing,
    handleEncode,
    handleDecode,
    handleBruteForce,
    clear,
    swapInputOutput,
    shiftMap,
  };
}
