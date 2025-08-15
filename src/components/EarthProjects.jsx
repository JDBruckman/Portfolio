import { useState, useMemo } from 'react';

export default function SpaceBackground() {
  const [clickedItem, setClickedItem] = useState('');
  const [hoveredItem, setHoveredItem] = useState('');

  // Generate stars only once using useMemo
  const stars = useMemo(() => {
    return [...Array(60)].map((_, i) => {
      const size = Math.random() * 6 + 2;
      const top = `${Math.random() * 100}%`;
      const left = `${Math.random() * 100}%`;
      const duration = (2 + Math.random() * 4).toFixed(2);
      const delay = Math.random() * 2;
      const opacity = Math.random() * 0.8 + 0.2;

      return {
        id: i,
        size,
        top,
        left,
        duration,
        delay,
        opacity
      };
    });
  }, []); // Empty dependency array means this only runs once

  const handleEarthClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setClickedItem('Earth-like planet clicked!');
    setTimeout(() => setClickedItem(''), 3000);
  };

  const handleMarsClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setClickedItem('Mars-like planet clicked!');
    setTimeout(() => setClickedItem(''), 3000);
  };

  const handleSmallPlanetClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setClickedItem('Small planet clicked!');
    setTimeout(() => setClickedItem(''), 3000);
  };

  const handleUFOClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setClickedItem('You found the UFO!');
    setTimeout(() => setClickedItem(''), 3000);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Enhanced Twinkling Stars */}
      {stars.map((star) => (
        <svg
          key={star.id}
          className="absolute"
          width={star.size}
          height={star.size}
          viewBox="0 0 24 24"
          style={{ 
            top: star.top, 
            left: star.left,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            pointerEvents: 'none'
          }}
        >
          <polygon
            points="12,2 15,9 22,9 17,14 18,21 12,17 6,21 7,14 2,9 9,9"
            fill="white"
            opacity={star.opacity}
          >
            <animate
              attributeName="opacity"
              values="0.2;1;0.2"
              dur={`${star.duration}s`}
              repeatCount="indefinite"
            />
          </polygon>
        </svg>
      ))}

      {/* SVG Scene */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        style={{ pointerEvents: 'auto' }}
      >
        <defs>
          {/* Detailed Earth Pattern */}
          <pattern
            id="earthPattern"
            patternUnits="userSpaceOnUse"
            width="300"
            height="200"
            patternTransform="translate(0,0)"
          >
            {/* Ocean base - full coverage */}
            <rect width="300" height="200" fill="#1e40af" />
            
            {/* Realistic continents - Africa/Europe style with only curves */}
            <path
              d="M50,60 C80,40 120,45 140,70 C160,50 180,65 200,80 C220,95 240,85 260,100 C280,90 300,110 320,95 C325,105 320,115 315,125 C300,130 280,125 260,140 C240,135 220,150 200,145 C180,160 160,155 140,170 C120,165 100,180 80,175 C60,160 40,165 20,150 C15,140 25,130 35,120 C42,100 45,80 50,60 Z"
              fill="#22c55e"
            />
            
            {/* North America style continent - all curves */}
            <path
              d="M10,20 C30,10 50,15 70,25 C90,20 110,30 130,35 C150,25 170,40 190,45 C195,55 192,65 188,75 C185,82 180,87 170,85 C150,75 130,90 110,85 C90,95 70,90 50,85 C30,90 15,85 8,75 C5,60 8,40 10,20 Z"
              fill="#16a34a"
            />
            
            {/* South America style - curved tapering */}
            <path
              d="M200,120 C215,110 230,115 245,125 C260,130 275,140 285,155 C283,167 278,178 270,186 C260,192 248,195 235,193 C225,190 215,185 208,178 C203,168 200,155 198,142 C197,135 198,127 200,120 Z"
              fill="#15803d"
            />
            
            {/* Islands and smaller landmasses */}
            <ellipse cx="80" cy="140" rx="12" ry="8" fill="#22c55e" />
            <ellipse cx="160" cy="45" rx="8" ry="6" fill="#16a34a" />
            <ellipse cx="260" cy="60" rx="15" ry="10" fill="#15803d" />
            
            <animateTransform
              attributeName="patternTransform"
              type="translate"
              from="0,0"
              to="-300,0"
              dur="30s"
              repeatCount="indefinite"
            />
          </pattern>

          {/* Realistic Cloud Pattern */}
          <pattern
            id="cloudsPattern"
            patternUnits="userSpaceOnUse"
            width="250"
            height="180"
            patternTransform="translate(0,0)"
          >
            {/* Cloud formations - swirling patterns */}
            <g opacity="0.7">
              {/* Hurricane/cyclone style cloud */}
              <path
                d="M60,50 C80,40 100,45 120,55 C140,50 160,60 170,80 C165,100 150,110 130,105 C110,110 90,100 80,80 C85,65 75,55 60,50"
                fill="white"
                opacity="0.6"
              />
              
              {/* Scattered cumulus clouds */}
              <ellipse cx="40" cy="90" rx="20" ry="8" fill="white" opacity="0.5" />
              <ellipse cx="65" cy="95" rx="15" ry="6" fill="white" opacity="0.4" />
              <ellipse cx="85" cy="88" rx="18" ry="7" fill="white" opacity="0.5" />
              
              {/* High altitude cirrus clouds */}
              <path
                d="M120,30 C150,25 180,35 210,30 C240,35 270,25 300,30"
                stroke="white"
                strokeWidth="4"
                fill="none"
                opacity="0.3"
              />
              
              {/* Weather front */}
              <path
                d="M10,120 C40,115 70,125 100,120 C130,125 160,115 190,120 C220,125 250,120 280,125"
                stroke="white"
                strokeWidth="6"
                fill="none"
                opacity="0.4"
              />
            </g>
            
            <animateTransform
              attributeName="patternTransform"
              type="translate"
              from="0,0"
              to="-250,0"
              dur="45s"
              repeatCount="indefinite"
            />
          </pattern>

          {/* Mars-like Planet Pattern */}
          <pattern
            id="marsPattern"
            patternUnits="userSpaceOnUse"
            width="200"
            height="150"
          >
            <rect width="200" height="150" fill="#cd7f32" />
            {/* Martian terrain features - all curved */}
            <path
              d="M20,40 C50,35 80,45 110,40 C140,45 170,35 200,40 C205,50 198,58 188,65 C170,75 140,65 110,70 C80,65 50,75 20,70 C12,62 15,50 20,40 Z"
              fill="#8b4513"
            />
            <path
              d="M0,90 C30,95 60,85 90,90 C120,95 150,85 180,90 C185,100 182,108 175,115 C150,125 120,115 90,120 C60,115 30,125 0,120 C-5,110 -2,100 0,90 Z"
              fill="#a0522d"
            />
            {/* Polar ice cap - already elliptical */}
            <ellipse cx="100" cy="20" rx="40" ry="10" fill="#f0f8ff" opacity="0.8" />
            
            <animateTransform
              attributeName="patternTransform"
              type="translate"
              from="0,0"
              to="-200,0"
              dur="25s"
              repeatCount="indefinite"
            />
          </pattern>

          {/* Atmospheric glow gradients */}
          <radialGradient id="earthGlow" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="rgba(135, 206, 235, 0.1)" />
            <stop offset="70%" stopColor="rgba(30, 144, 255, 0.3)" />
            <stop offset="100%" stopColor="rgba(0, 100, 200, 0.6)" />
          </radialGradient>

          <radialGradient id="marsGlow" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="rgba(255, 140, 100, 0.1)" />
            <stop offset="70%" stopColor="rgba(205, 127, 50, 0.3)" />
            <stop offset="100%" stopColor="rgba(139, 69, 19, 0.5)" />
          </radialGradient>

          {/* Shadow gradients for 3D effect */}
          <radialGradient id="planetShadow" cx="70%" cy="70%" r="50%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0.4)" />
          </radialGradient>
        </defs>

        {/* Large Earth-like planet - Centered at top */}
        <circle 
          cx="400" 
          cy="150" 
          r="90" 
          fill="transparent"
          onClick={handleEarthClick}
          onMouseEnter={() => setHoveredItem('earth')}
          onMouseLeave={() => setHoveredItem('')}
          style={{ 
            cursor: 'pointer',
            pointerEvents: 'all'
          }}
        />
        <g style={{ pointerEvents: 'none' }} opacity={hoveredItem === 'earth' ? 0.9 : 1}>
          {/* Atmospheric glow */}
          <circle cx="400" cy="150" r="90" fill="url(#earthGlow)" />
          {/* Main planet surface */}
          <circle cx="400" cy="150" r="80" fill="url(#earthPattern)" />
          {/* Cloud layer */}
          <circle cx="400" cy="150" r="80" fill="url(#cloudsPattern)" />
          {/* 3D shading */}
          <circle cx="400" cy="150" r="80" fill="url(#planetShadow)" />
        </g>

        {/* Mars-like planet - Bottom left */}
        <circle 
          cx="150" 
          cy="450" 
          r="58" 
          fill="transparent"
          onClick={handleMarsClick}
          onMouseEnter={() => setHoveredItem('mars')}
          onMouseLeave={() => setHoveredItem('')}
          style={{ 
            cursor: 'pointer',
            pointerEvents: 'all'
          }}
        />
        <g style={{ pointerEvents: 'none' }} opacity={hoveredItem === 'mars' ? 0.9 : 1}>
          {/* Atmospheric glow */}
          <circle cx="150" cy="450" r="58" fill="url(#marsGlow)" />
          {/* Main planet surface */}
          <circle cx="150" cy="450" r="50" fill="url(#marsPattern)" />
          {/* Thin atmosphere/dust storms */}
          <circle cx="150" cy="450" r="50" fill="rgba(205, 127, 50, 0.2)" />
          {/* 3D shading */}
          <circle cx="150" cy="450" r="50" fill="url(#planetShadow)" />
        </g>

        {/* Small planet - Bottom right */}
        <circle 
          cx="650" 
          cy="450" 
          r="25" 
          fill="transparent"
          onClick={handleSmallPlanetClick}
          onMouseEnter={() => setHoveredItem('small')}
          onMouseLeave={() => setHoveredItem('')}
          style={{ 
            cursor: 'pointer',
            pointerEvents: 'all'
          }}
        />
        <g style={{ pointerEvents: 'none' }} opacity={hoveredItem === 'small' ? 0.9 : 1}>
          <circle cx="650" cy="450" r="25" fill="#4a5568" />
          <circle cx="650" cy="450" r="25" fill="url(#planetShadow)" />
        </g>

        {/* UFO moving across screen under Earth */}
        <g>
          {/* Moving clickable area that follows UFO path */}
          <circle 
            r="35" 
            fill="transparent"
            onClick={handleUFOClick}
            onMouseEnter={() => setHoveredItem('ufo')}
            onMouseLeave={() => setHoveredItem('')}
            style={{ 
              cursor: 'pointer',
              pointerEvents: 'all',
              animation: 'crossScreenClickArea 25s linear infinite'
            }}
          />
          
          {/* Visual UFO elements */}
          <g style={{ pointerEvents: 'none' }} opacity={hoveredItem === 'ufo' ? 0.9 : 1}>
            <g style={{ animation: 'crossScreen 25s linear infinite' }}>
              {/* Main saucer rim - dark metallic */}
              <ellipse cx="25" cy="22" rx="32" ry="8" fill="#4a5568" stroke="#2d3748" strokeWidth="2" />
              
              {/* Saucer rim highlight */}
              <ellipse cx="25" cy="20" rx="30" ry="6" fill="#718096" />
              
              {/* Upper dome - smaller and teal/turquoise like the image */}
              <ellipse cx="25" cy="14" rx="14" ry="8" fill="#38b2ac" stroke="#2c7a7b" strokeWidth="1.5" />
              
              {/* Dome highlight for 3D effect */}
              <ellipse cx="21" cy="11" rx="6" ry="3" fill="#4fd1c7" opacity="0.7" />
              
              {/* Central darker band on rim */}
              <ellipse cx="25" cy="22" rx="28" ry="3" fill="#2d3748" />
              
              {/* Small lights on the rim - cyan/teal colored */}
              <circle cx="5" cy="22" r="1.5" fill="#00e5ff">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="15" cy="20" r="1.5" fill="#00e5ff">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="35" cy="20" r="1.5" fill="#00e5ff">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <circle cx="45" cy="22" r="1.5" fill="#00e5ff">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
              </circle>
              
              {/* Secondary propulsion glow */}
              <ellipse cx="25" cy="32" rx="6" ry="1" fill="#00e5ff" opacity="0.5">
                <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
              </ellipse>
              
              {/* Subtle metallic edge details */}
              <ellipse cx="25" cy="19" rx="29" ry="1" fill="#a0aec0" opacity="0.8" />
              <ellipse cx="25" cy="24" rx="29" ry="1" fill="#2d3748" opacity="0.6" />
            </g>
          </g>
        </g>

        <style>{`
          @keyframes crossScreen {
            0% { 
              transform: translate(-50px, 50px); 
            }
            25% { 
              transform: translate(200px, 180px); 
            }
            50% { 
              transform: translate(400px, 280px); 
            }
            75% { 
              transform: translate(600px, 180px); 
            }
            100% { 
              transform: translate(850px, 50px); 
            }
          }
          
          @keyframes crossScreenClickArea {
            0% { 
              transform: translate(-25px, 72px); 
            }
            25% { 
              transform: translate(225px, 202px); 
            }
            50% { 
              transform: translate(425px, 302px); 
            }
            75% { 
              transform: translate(625px, 202px); 
            }
            100% { 
              transform: translate(875px, 72px); 
            }
          }
        `}</style>
      </svg>

      {/* Text overlay with subtle animation */}
      <div className="absolute inset-0 flex flex-col mt-80 items-center justify-center text-center text-white" style={{ pointerEvents: 'none' }}>
        <h1 className="text-4xl font-bold mb-4 animate-pulse">Exploring New Worlds</h1>
        <p className="max-w-md text-lg leading-relaxed">
          From the center of our cosmic journey, we reach out to distant worlds. Each planet tells a story of possibility, while mysterious visitors circle our dreams of the future.
        </p>
      </div>

      {/* Click feedback display */}
      {clickedItem && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-10 animate-bounce">
          {clickedItem}
        </div>
      )}

      {/* Debug hover state */}
      {hoveredItem && (
        <div className="absolute top-16 left-4 bg-green-600 text-white px-4 py-2 rounded">
          Hovering: {hoveredItem}
        </div>
      )}
    </div>
  );
}