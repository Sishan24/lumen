import React from 'react';

const ProgressRing = ({
  percentage = 0,
  size = 120,
  strokeWidth = 10,
  label = '',
  color = 'blue',
  className = ''
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const validPct = Math.min(100, Math.max(0, percentage || 0));
  const offset = circumference - (validPct / 100) * circumference;

  const strokeColors = {
    blue: 'stroke-blue-500',
    purple: 'stroke-purple-500',
    green: 'stroke-emerald-500',
    amber: 'stroke-amber-500',
    pink: 'stroke-pink-500',
    gradient: 'url(#lumenRingGradient)'
  };

  const selectedStroke = strokeColors[color] || strokeColors.blue;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id="lumenRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#F1F5F9"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color === 'gradient' ? 'url(#lumenRingGradient)' : undefined}
          className={`${color !== 'gradient' ? selectedStroke : ''} transition-all duration-1000 ease-out`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-bold text-slate-800 tracking-tight">
          {validPct}%
        </span>
        {label && <span className="text-[11px] font-medium text-slate-400 mt-0.5">{label}</span>}
      </div>
    </div>
  );
};

export default ProgressRing;
