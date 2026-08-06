import React from 'react';
import { motion } from 'framer-motion';

export default function SubjectCard({ subject, icon, label, onClick, color }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/90 backdrop-blur shadow-lg hover:shadow-xl transition-shadow cursor-pointer min-w-[140px]"
    >
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl ${
        color === 'blue' ? 'bg-blue-50' : 'bg-green-50'
      }`}>
        {icon}
      </div>
      <span className="font-bold text-gray-800 text-lg">{label}</span>
    </motion.button>
  );
}