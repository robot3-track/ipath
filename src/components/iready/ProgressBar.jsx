import React from 'react';

export default function ProgressBar({ current, total, color = 'blue' }) {
  const percentage = total > 0 ? (current / total) * 100 : 0;
  const barColor = color === 'blue' ? 'bg-blue-500' : 'bg-green-500';
  const trackColor = color === 'blue' ? 'bg-blue-100' : 'bg-green-100';
  
  return (
    <div className="w-full">
      <div className="flex justify-between text-sm mb-1 text-white/80 font-semibold">
        <span>Question {current} of {total}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className={`w-full h-3 ${trackColor} rounded-full overflow-hidden`}>
        <div
          className={`h-full ${barColor} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}