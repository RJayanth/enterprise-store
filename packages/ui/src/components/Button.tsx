"use client";

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  style,
  ...props 
}) => {
  // We'll use inline styles for raw architectural setup, 
  // later we can bind Tailwind tokens!
  const baseStyle: React.CSSProperties = {
    padding: '10px 20px',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    transition: 'background-color 0.2s',
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: { backgroundColor: '#2563eb', color: '#ffffff' },
    secondary: { backgroundColor: '#4b5563', color: '#ffffff' },
    danger: { backgroundColor: '#dc2626', color: '#ffffff' },
  };

  return (
    <button 
      style={{ ...baseStyle, ...variants[variant], ...style }} 
      {...props}
    >
      {children}
    </button>
  );
};