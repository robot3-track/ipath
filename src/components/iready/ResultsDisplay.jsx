import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { getPlacement, getPlacementColor, getPlacementLabel } from '@/lib/scoringData';
import { ClipboardList, TrendingUp, BookOpen } from 'lucide-react';
import ReviewPanel from './ReviewPanel';

export default function ResultsDisplay({ score, gradeLevel, subject, totalCorrect, totalQuestions, answerHistory = [], onBackHome }) {
  const [showReview, setShowReview] = useState(false);
  const placementData = getPlacement(subject, gradeLevel, score);
  const placementLabel = getPlacementLabel(placementData.placement);
  const placementColors = getPlacementColor(placementData.placement);

  const isMath = subject === 'math';
  const brainColor = isMath ? '#1565C0' : '#2E7D32';
  const sparkleColor = isMath ? '#42A5F5' : '#66BB6A';
  const btnBg = isMath ? 'bg-blue-500 hover:bg-blue-600' : 'bg-green-500 hover:bg-green-600';

  const gradeName = gradeLevel === 0 ? 'Kindergarten' : `Grade ${gradeLevel}`;

  // Grade-level label shown on brain
  const brainLabel = placementData.label || gradeName;

  return (
    <div className="min-h-[calc(100vh-48px)] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center"
      >
        <h2 className="text-2xl font-black text-gray-900 mb-4">Diagnostic Complete!</h2>

        {/* Brain with grade label */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="relative inline-flex items-center justify-center mb-4"
        >
          {['top-0 right-2', 'top-2 -right-3', '-top-2 left-4', 'top-0 left-0', 'bottom-4 -right-3', 'bottom-2 -left-3'].map((pos, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0.6, 1], scale: [0, 1, 0.8, 1] }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.6 }}
              className={`absolute ${pos} text-lg`}
              style={{ color: sparkleColor }}
            >✦</motion.span>
          ))}

          <svg viewBox="0 0 120 100" width="180" height="155">
            <ellipse cx="60" cy="55" rx="48" ry="38" fill={brainColor} opacity="0.15" />
            <path
              d="M60 20 C35 20 18 35 18 55 C18 72 30 84 45 86 C45 90 50 94 60 94 C70 94 75 90 75 86 C90 84 102 72 102 55 C102 35 85 20 60 20 Z"
              fill={brainColor}
            />
            <path d="M60 22 C60 22 55 30 55 40 C55 50 60 55 60 55 C60 55 65 50 65 40 C65 30 60 22 60 22Z" fill="white" opacity="0.15" />
            <path d="M35 40 C35 40 25 45 25 55 C25 60 28 65 35 68" stroke="white" strokeWidth="2" fill="none" opacity="0.25" />
            <path d="M85 40 C85 40 95 45 95 55 C95 60 92 65 85 68" stroke="white" strokeWidth="2" fill="none" opacity="0.25" />
          </svg>

          {/* Grade label on brain */}
          <div className="absolute flex flex-col items-center justify-center" style={{ width: 100 }}>
            <span className="font-black text-white leading-none" style={{ fontSize: brainLabel.length > 7 ? '0.85rem' : '1rem', textShadow: '0 2px 4px rgba(0,0,0,0.4)', textAlign: 'center' }}>
              {brainLabel}
            </span>
          </div>
        </motion.div>

        {/* Placement badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`inline-block px-4 py-2 rounded-full mb-3 ${placementColors.bg} border ${placementColors.border}`}
        >
          <span className={`font-bold text-sm ${placementColors.text}`}>{placementLabel}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-gray-400 text-sm mb-6 leading-relaxed"
        >
          The results of the Diagnostic help determine<br />what you know and what you need to work on.
        </motion.p>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex justify-center gap-6 mb-6"
        >
          <div className="text-center">
            <p className="text-2xl font-black text-gray-800">{totalCorrect}/{totalQuestions}</p>
            <p className="text-xs text-gray-400 font-semibold">Correct</p>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="text-center">
            <p className="text-2xl font-black text-gray-800">{Math.round((totalCorrect / totalQuestions) * 100)}%</p>
            <p className="text-xs text-gray-400 font-semibold">Accuracy</p>
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-8 mb-4"
        >
          <button onClick={onBackHome} className="flex flex-col items-center gap-2 group">
            <div className={`w-14 h-14 rounded-full ${btnBg} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
              <ClipboardList className="w-7 h-7 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-700">To Do</span>
          </button>
          <button onClick={onBackHome} className="flex flex-col items-center gap-2 group">
            <div className={`w-14 h-14 rounded-full ${btnBg} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-700">My Progress</span>
          </button>
        </motion.div>

        {/* Review mistakes button */}
        {answerHistory.filter(r => !r.correct).length > 0 && !showReview && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            onClick={() => setShowReview(true)}
            className="w-full mt-2 mb-3 py-2.5 rounded-xl border-2 border-dashed border-red-300 text-red-500 font-bold text-sm hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            Review {answerHistory.filter(r => !r.correct).length} Missed Question{answerHistory.filter(r => !r.correct).length > 1 ? 's' : ''}
          </motion.button>
        )}

        {showReview && (
          <ReviewPanel answerHistory={answerHistory} color={isMath ? 'blue' : 'green'} />
        )}

        <p className="text-xs text-gray-300 mt-3">
          {isMath ? 'Mathematics' : 'Reading'} • {gradeName}
        </p>
      </motion.div>
    </div>
  );
}