import React from 'react';

const Card = ({
  children,
  className = '',
  hoverEffect = false,
  glass = true,
  onClick,
  ...props
}) => {
  const baseClass = glass
    ? 'bg-white/80 backdrop-blur-md border border-white/60 shadow-soft'
    : 'bg-white border border-slate-200/80 shadow-soft';

  const hoverClass = hoverEffect
    ? 'transition-all duration-300 hover:shadow-elevated hover:-translate-y-0.5 cursor-pointer'
    : '';

  return (
    <div
      className={`rounded-2xl p-6 ${baseClass} ${hoverClass} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
