import React from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function IPathHeader({ userName, subject }) {
  const navigate = useNavigate();
  const bgColor = subject === 'math' ? 'bg-blue-600' : subject === 'reading' ? 'bg-green-600' : 'bg-green-700';

  return (
    <header className={`${bgColor} text-white px-4 py-2 flex items-center justify-between`}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 flex-shrink-0">
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <rect x="2" y="8" width="16" height="16" rx="2" fill="#F57C00" transform="rotate(-10 10 16)" />
            <rect x="12" y="4" width="16" height="16" rx="2" fill="#00897B" transform="rotate(5 20 12)" />
            <rect x="8" y="16" width="16" height="16" rx="2" fill="#2962FF" transform="rotate(-5 16 24)" />
          </svg>
        </div>
        {subject && (
          <div className="flex gap-1">
            <button className={`px-3 py-1 rounded-full text-sm font-bold ${subject === 'reading' ? 'bg-white/20' : 'bg-transparent opacity-60'}`}>
              📖 Reading
            </button>
            <button className={`px-3 py-1 rounded-full text-sm font-bold ${subject === 'math' ? 'bg-white/20' : 'bg-transparent opacity-60'}`}>
              ➕➖ Math
            </button>
          </div>
        )}
      </div>

      <span className="font-bold text-lg absolute left-1/2 -translate-x-1/2">{userName || 'Student'}</span>

      <button onClick={() => navigate('/')} className="hover:opacity-80 ml-auto">
        <X className="w-5 h-5" />
      </button>
    </header>
  );
}