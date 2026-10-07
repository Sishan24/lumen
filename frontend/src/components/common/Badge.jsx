import React from 'react';

const Badge = ({ children, variant = 'blue', size = 'sm', className = '' }) => {
  const variantMap = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200/60',
    purple: 'bg-purple-50 text-purple-700 border-purple-200/60',
    pink: 'bg-pink-50 text-pink-700 border-pink-200/60',
    mint: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
    gold: 'bg-amber-50 text-amber-700 border-amber-200/60',
    red: 'bg-rose-50 text-rose-700 border-rose-200/60',
    gray: 'bg-slate-100 text-slate-700 border-slate-200',
    // Performance classifications
    Excellent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Good: 'bg-blue-50 text-blue-700 border-blue-200',
    Developing: 'bg-amber-50 text-amber-700 border-amber-200',
    'Needs Attention': 'bg-rose-50 text-rose-700 border-rose-200'
  };

  const sizeClasses = {
    xs: 'px-2 py-0.5 text-[11px]',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  };

  const styleClass = variantMap[variant] || variantMap.blue;

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${styleClass} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
