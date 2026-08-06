import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function QuestionCard({ question, passage, options, onAnswer, color = 'blue', questionNumber }) {
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const borderColor = color === 'blue' ? 'border-blue-200' : 'border-green-200';
  const hoverBg = color === 'blue' ? 'hover:bg-blue-50' : 'hover:bg-green-50';
  const selectedBg = color === 'blue' ? 'bg-blue-100 border-blue-500' : 'bg-green-100 border-green-500';
  const btnColor = color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700';
  const speakingBg = color === 'blue' ? 'bg-blue-100' : 'bg-green-100';
  const speakingIcon = color === 'blue' ? 'text-blue-600' : 'text-green-600';

  // Cancel speech when question changes
  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [questionNumber]);

  // Cleanup on unmount
  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  const speak = () => {
    if (!window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToRead = passage ? `${passage}. Question: ${question}` : question;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setConfirmed(true);
    setTimeout(() => {
      onAnswer(selected);
      setSelected(null);
      setConfirmed(false);
    }, 300);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={questionNumber}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Passage panel */}
            {passage && (
              <div className={`md:w-1/2 p-6 border-r ${borderColor} bg-gray-50`}>
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-semibold shadow-sm border">Passage</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-semibold shadow-sm border text-gray-400">Audio / Picture</span>
                </div>
                <div className="prose prose-sm max-h-72 overflow-y-auto">
                  <p className="text-gray-700 leading-relaxed text-sm">{passage}</p>
                </div>
              </div>
            )}

            {/* Question + Options panel */}
            <div className={`${passage ? 'md:w-1/2' : 'w-full'} p-6 md:p-8`}>
              <div className="flex items-start gap-3 mb-6">
                <button
                  onClick={speak}
                  title={isSpeaking ? 'Stop audio' : 'Read aloud'}
                  className={`flex-shrink-0 mt-1 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                    isSpeaking ? `${speakingBg} animate-pulse` : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {isSpeaking
                    ? <VolumeX className={`w-4 h-4 ${speakingIcon}`} />
                    : <Volume2 className="w-4 h-4 text-gray-600" />
                  }
                </button>
                <p className="text-gray-900 font-semibold text-base md:text-lg leading-relaxed">
                  {question}
                </p>
              </div>

              <div className="space-y-3">
                {options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => !confirmed && setSelected(idx)}
                    className={`w-full text-left px-5 py-3.5 rounded-xl border-2 transition-all duration-200 font-medium text-sm md:text-base ${
                      selected === idx
                        ? selectedBg
                        : `border-gray-200 ${hoverBg} bg-white`
                    } ${confirmed ? 'pointer-events-none' : 'cursor-pointer'}`}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  onClick={handleConfirm}
                  disabled={selected === null || confirmed}
                  className={`${btnColor} text-white font-bold px-8 py-2 rounded-full text-base disabled:opacity-40`}
                >
                  Next →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}