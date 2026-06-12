import React from 'react';
import styles from './Common.module.css';

const Button = ({ children, variant = 'default', onClick, disabled, className = '', fullWidth, ...props }) => {
  const variantClass = variant !== 'default' ? `glass-button ${variant}` : 'glass-button';
  const widthClass = fullWidth ? styles.fullWidth : '';
  
  return (
    <button
      className={`${variantClass} ${widthClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
