import React from 'react';

const ProgressBar = ({
  percentage = 0,
  label = '',
  color = 'blue',
  showPercentage = true,
  height = 'h-2.5',
  className = ''
}) => {
  const validPct = Math.min(100, Math.max(0, percentage || 0));

  const colorVariants = {
    blue: 'bg-gradient-to-r from-blue-500 to-sky-400',
    purple: 'bg-gradient-to-r from-purple-500 to-indigo-500',
    mint: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    green: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    pink: 'bg-gradient-to-r from-pink-500 to-rose-400',
    amber: 'bg-gradient-to-r from-amber-500 to-orange-400',
  };

  const selectedColor = colorVariants[color] || colorVariants.blue;

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5 text-xs font-medium">
          {label && <span className="text-slate-700">{label}</span>}
          {showPercentage && <span className="text-slate-500 font-semibold">{validPct}%</span>}
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${height}`}>
        <div
          className={`${height} rounded-full ${selectedColor} transition-all duration-700 ease-out`}
          style={{ width: `${validPct}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
