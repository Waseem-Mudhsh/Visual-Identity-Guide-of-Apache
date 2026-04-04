import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'white' | 'navy' | 'glass';
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  variant = 'white', 
  className = '',
  padding = 'md'
}) => {
  const baseStyles = "rounded-2xl transition-all duration-300 overflow-hidden";
  
  const variants = {
    white: "bg-white border border-gray-100 shadow-sm hover:shadow-md",
    navy: "bg-brand-navy text-white shadow-xl shadow-brand-navy/20",
    glass: "bg-white/70 backdrop-blur-md border border-white/20 shadow-lg"
  };

  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6 md:p-8",
    lg: "p-8 md:p-12"
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${className}`}>
      {children}
    </div>
  );
};
