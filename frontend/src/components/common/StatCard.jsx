import React from 'react';
import Card from './Card';

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'blue',
  trend,
  className = ''
}) => {
  const colorMap = {
    blue: {
      bg: 'bg-blue-50 text-blue-600',
      glow: 'hover:shadow-glow-blue',
      border: 'border-blue-100'
    },
    purple: {
      bg: 'bg-purple-50 text-purple-600',
      glow: 'hover:shadow-glow-lavender',
      border: 'border-purple-100'
    },
    pink: {
      bg: 'bg-pink-50 text-pink-600',
      glow: 'hover:shadow-rose-100',
      border: 'border-pink-100'
    },
    green: {
      bg: 'bg-emerald-50 text-emerald-600',
      glow: 'hover:shadow-emerald-100',
      border: 'border-emerald-100'
    },
    amber: {
      bg: 'bg-amber-50 text-amber-600',
      glow: 'hover:shadow-amber-100',
      border: 'border-amber-100'
    }
  };

  const scheme = colorMap[color] || colorMap.blue;

  return (
    <Card hoverEffect className={`relative overflow-hidden transition-all duration-300 ${scheme.glow} ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">{title}</p>
          <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight">{value}</h3>
          {subtitle && (
            <p className="text-xs text-slate-500 mt-1 font-medium">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1.5 mt-2 text-xs font-medium">
              <span className={trend.positive ? 'text-emerald-600' : 'text-rose-600'}>
                {trend.positive ? '↑' : '↓'} {trend.value}
              </span>
              <span className="text-slate-400">{trend.label}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl ${scheme.bg} flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
