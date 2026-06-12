import React from 'react';

const GlassPanel = ({ children, heavy = false, className = '', ...props }) => {
  const baseClass = heavy ? 'glass-panel-heavy' : 'glass-panel';
  return (
    <div className={`${baseClass} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default GlassPanel;
