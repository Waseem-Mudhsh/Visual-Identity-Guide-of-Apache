import React from 'react';

interface LogoProps {
  variant?: 'primary' | 'navy' | 'white';
  size?: 'small' | 'medium' | 'large' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'primary', size = 'medium' }) => {
  const sizes = {
    small: "w-16 h-16",
    medium: "w-32 h-32",
    large: "w-48 h-48",
    xl: "w-64 h-64"
  };

  const colors = {
    primary: "var(--color-brand-gold)",
    navy: "var(--color-brand-navy)",
    white: "#fffefe"
  };

  const color = colors[variant] || colors.primary;

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${sizes[size]} transition-all duration-500`}

      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle for contrast */}
      {variant === 'white' && (
        <circle cx="50" cy="50" r="48" fill="#1A2840" opacity="0.1" />
      )}

      {/* Main A shape with geometric pattern */}
      <path
        d="M50 20 L70 70 L62 70 L58 58 L42 58 L38 70 L30 70 L50 20Z"
        fill={color}
        stroke={color}
        strokeWidth="1"
      />

      {/* Horizontal bar of A with textile pattern */}
      <path
        d="M44 52 L56 52 L54 46 L46 46 Z"
        fill={variant === 'navy' ? '#C9A35A' : '#1A2840'}
      />

      {/* Geometric accent lines representing fabric weave */}
      <line x1="35" y1="75" x2="45" y2="75" stroke={color} strokeWidth="2" />
      <line x1="55" y1="75" x2="65" y2="75" stroke={color} strokeWidth="2" />
      <line x1="40" y1="79" x2="60" y2="79" stroke={color} strokeWidth="1.5" />

      {/* Abstract arrow/feather element (Apache reference) */}
      <path
        d="M50 15 L48 20 L52 20 Z"
        fill={color}
      />

      {/* APACHE text */}
      <text
        x="50"
        y="92"
        textAnchor="middle"
        fill={color}
        fontFamily="Playfair Display, serif"
        fontSize={10}
        fontWeight="700"
        letterSpacing="1"
      >
        APACHE
      </text>
    </svg>
  );
};
