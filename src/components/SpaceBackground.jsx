import React, { useMemo } from 'react';

const SpaceBackground = () => {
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
    </div>
  );
};

export default SpaceBackground;