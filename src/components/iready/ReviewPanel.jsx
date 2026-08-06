import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function ReviewPanel({ answerHistory, color }) {
  const [openIdx, setOpenIdx] = useState(null);

  const incorrect = answerHistory.filter(r => !r.correct);
  const accentBg = color === 'blue' ? 'bg-blue-600' : 'bg-green-600';
  const accentText = color === 'blue' ? 'text-blue-700' : 'text-green-700';
  const accentBorder = color === 'blue' ? 'border-blue-200' : 'border-green-200';

  if (incorrect.length === 0) {
    return (
      <div className="mt-4 text-center py-6">
        <CheckCircle2 className="w-10 h-10 text-green-500 mx-auto mb-2" />
        <p className="font-bold text-gray-700">Perfect! No wrong answers to review.</p>
      </div>
    );
  }

  return (
    <div className="mt-2 space-y-2 text-left max-h-96 overflow-y-auto pr-1">
      <p className="text-xs text-gray-400 font-semibold mb-3 text-center">{incorrect.length} question{incorrect.length > 1 ? 's' : ''} to review</p>
      {incorrect.map((r, i) => (
        <div key={i} className={`border rounded-xl overflow-hidden ${accentBorder}`}>
          <button
            className="w-full flex items-center justify-between px-4 py-3 bg-red-50 hover:bg-red-100 transition-colors"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
          >
            <div className="flex items-center gap-2 min-w-0">
              <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span className="text-sm font-semibold text-gray-800 truncate">{r.question.question}</span>
            </div>
            {openIdx === i ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
          </button>

          <AnimatePresence>
            {openIdx === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 py-3 bg-white space-y-3">
                  {r.question.passage && (
                    <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600 leading-relaxed border border-gray-100">
                      <span className="font-bold text-gray-500 block mb-1 uppercase tracking-wide text-[10px]">Passage</span>
                      {r.question.passage}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {r.question.options.map((opt, oi) => {
                      const isCorrect = oi === r.question.correct;
                      const isChosen = oi === r.selectedIndex;
                      return (
                        <div
                          key={oi}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                            isCorrect
                              ? 'bg-green-50 border border-green-300 font-semibold text-green-800'
                              : isChosen
                              ? 'bg-red-50 border border-red-300 text-red-700 line-through'
                              : 'bg-gray-50 text-gray-500'
                          }`}
                        >
                          {isCorrect && <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />}
                          {isChosen && !isCorrect && <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />}
                          {!isCorrect && !isChosen && <span className="w-4 h-4 flex-shrink-0" />}
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  <p className={`text-xs font-semibold ${accentText}`}>
                    Domain: {r.question.domain} · Grade {r.gradeKey}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}