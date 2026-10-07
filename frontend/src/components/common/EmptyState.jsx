import React from 'react';
import { BookOpen } from 'lucide-react';

const EmptyState = ({
  icon: Icon = BookOpen,
  title = "No data available",
  description = "There are no records to display at this time.",
  action = null,
  className = ""
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 lg:p-12 text-center rounded-2xl border-2 border-dashed border-slate-200/80 bg-white/40 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mb-4 shadow-sm">
        <Icon className="w-7 h-7" />
      </div>
      <h4 className="text-base font-semibold text-slate-800 mb-1">{title}</h4>
      <p className="text-xs text-slate-500 max-w-sm mb-5 leading-relaxed">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
};

export default EmptyState;
