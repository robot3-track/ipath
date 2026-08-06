import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Calculator, Zap, ClipboardList } from 'lucide-react';

export default function SetupPanel({ subject, onStart, onBack }) {
  const [grade, setGrade] = useState('');
  const [mode, setMode] = useState('');
  const [customCount, setCustomCount] = useState(10);

  const isMath = subject === 'math';
  const color = isMath ? 'blue' : 'green';
  const headerBg = isMath ? 'bg-blue-600' : 'bg-green-600';
  const btnBg = isMath ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700';
  const accentBg = isMath ? 'bg-blue-50' : 'bg-green-50';
  const accentText = isMath ? 'text-blue-700' : 'text-green-700';
  const accentBorder = isMath ? 'border-blue-200' : 'border-green-200';
  const ringColor = isMath ? 'ring-blue-500' : 'ring-green-500';

  const maxGrade = isMath ? 8 : 5;
  const grades = ['K', ...Array.from({ length: maxGrade }, (_, i) => String(i + 1))];

  const handleStart = () => {
    if (!grade || !mode) return;
    const gradeNum = grade === 'K' ? 0 : parseInt(grade);
    const totalQuestions = mode === 'full' ? (isMath ? 40 : 35) : customCount;
    onStart({ grade: gradeNum, totalQuestions, mode });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-lg"
      >
        {/* Header */}
        <div className={`${headerBg} px-6 py-5 text-white`}>
          <div className="flex items-center gap-3">
            {isMath ? <Calculator className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
            <div>
              <h2 className="text-xl font-bold">{isMath ? 'Math' : 'Reading'} Diagnostic</h2>
              <p className="text-white/70 text-sm">Set up your practice test</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Grade Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Select Your Grade Level</label>
            <Select value={grade} onValueChange={setGrade}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose grade..." />
              </SelectTrigger>
              <SelectContent>
                {grades.map(g => (
                  <SelectItem key={g} value={g}>Grade {g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Mode Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">Test Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setMode('full')}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  mode === 'full' 
                    ? `${accentBg} ${accentBorder} ring-2 ${ringColor}` 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <ClipboardList className={`w-6 h-6 mb-2 ${mode === 'full' ? accentText : 'text-gray-400'}`} />
                <p className="font-bold text-sm">Full Diagnostic</p>
                <p className="text-xs text-gray-500 mt-1">{isMath ? '40' : '35'} questions</p>
              </button>
              <button
                onClick={() => setMode('practice')}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  mode === 'practice' 
                    ? `${accentBg} ${accentBorder} ring-2 ${ringColor}` 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Zap className={`w-6 h-6 mb-2 ${mode === 'practice' ? accentText : 'text-gray-400'}`} />
                <p className="font-bold text-sm">Practice Mode</p>
                <p className="text-xs text-gray-500 mt-1">Choose # of questions</p>
              </button>
            </div>
          </div>

          {/* Custom question count */}
          {mode === 'practice' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              <label className="block text-sm font-bold text-gray-700 mb-2">Number of Questions</label>
              <div className="flex items-center gap-3">
                {[5, 10, 15, 20, 25].map(n => (
                  <button
                    key={n}
                    onClick={() => setCustomCount(n)}
                    className={`w-12 h-12 rounded-xl font-bold text-sm transition-all ${
                      customCount === n
                        ? `${isMath ? 'bg-blue-600' : 'bg-green-600'} text-white shadow-lg`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Info box */}
          <div className={`${accentBg} rounded-xl p-4 border ${accentBorder}`}>
            <p className="text-xs text-gray-600 leading-relaxed">
              <strong className={accentText}>How it works:</strong> The test adapts to your level. 
              Correct answers make questions harder. Incorrect answers make them easier. 
              The goal is to find your "just right" level — not to get every question right!
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onBack} className="flex-1 rounded-full">
              ← Back
            </Button>
            <Button
              onClick={handleStart}
              disabled={!grade || !mode}
              className={`flex-1 ${btnBg} text-white font-bold rounded-full disabled:opacity-40`}
            >
              Start Diagnostic →
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}