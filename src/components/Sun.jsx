import React from 'react';

const Sun = ({ isSelected, onClick, size }) => (
  <div
    className="relative flex-shrink-0 cursor-pointer transition-transform duration-300 hover:scale-110"
    onClick={onClick}
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`
        drop-shadow-lg transition-all duration-300
        ${isSelected ? 'scale-125 drop-shadow-xl' : ''}
      `}
    >
      <defs>
        <radialGradient id="sunCore" cx="0.3" cy="0.3">
          <stop offset="0%" stopColor="#FFFACD" />
          <stop offset="40%" stopColor="#FFD700" />
          <stop offset="70%" stopColor="#FFA500" />
          <stop offset="100%" stopColor="#FF6347" />
        </radialGradient>
        <radialGradient id="sunGlow" cx="0.5" cy="0.5">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FF4500" stopOpacity="0.3" />
        </radialGradient>
        <filter id="sunFlare">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer glow */}
      <circle cx="100" cy="100" r="95" fill="url(#sunGlow)" filter="url(#sunFlare)" opacity="0.6" />
      
      {/* Sun surface with texture */}
      <circle cx="100" cy="100" r="80" fill="url(#sunCore)" />
      
      {/* Solar flares */}
      <circle cx="100" cy="100" r="82" fill="none" stroke="#FFD700" strokeWidth="2" opacity="0.7">
        <animate attributeName="r" values="80;85;80" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="3s" repeatCount="indefinite" />
      </circle>
      
      {/* Surface details */}
      <circle cx="85" cy="90" r="8" fill="#FF6347" opacity="0.6" />
      <circle cx="115" cy="110" r="6" fill="#FF6347" opacity="0.5" />
      <circle cx="95" cy="120" r="4" fill="#FF4500" opacity="0.7" />
    </svg>
    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
      <span className="text-white text-xs font-medium whitespace-nowrap">Sun</span>
    </div>
  </div>
);

export default Sun;