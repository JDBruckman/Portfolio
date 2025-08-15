import React, { useState, useEffect } from 'react';

const SolarSystem = () => {
  const [isPortrait, setIsPortrait] = useState(false);
  const [selectedBody, setSelectedBody] = useState(null);

  // Monitor screen orientation and size changes
  useEffect(() => {
    const handleResize = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };

    handleResize(); // Set initial orientation
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Celestial body information
  const celestialBodiesInfo = {
    sun: {
      name: 'The Sun',
      info: 'The Sun is a G-type main-sequence star that formed approximately 4.6 billion years ago. It contains 99.86% of the mass in the Solar System and generates energy through nuclear fusion in its core, converting hydrogen into helium at temperatures of 15 million°C.'
    },
    mercury: {
      name: 'Mercury',
      info: 'Mercury is the smallest planet in our Solar System and the closest to the Sun. It has extreme temperature variations, from 427°C during the day to -173°C at night. Its surface is heavily cratered, similar to our Moon, and it has no atmosphere to retain heat.'
    },
    venus: {
      name: 'Venus',
      info: 'Venus is the hottest planet in our Solar System with surface temperatures of 462°C due to a runaway greenhouse effect. Its thick atmosphere is 96% carbon dioxide with sulfuric acid clouds. It rotates backwards compared to most planets.'
    },
    earth: {
      name: 'Earth',
      info: 'Earth is the only known planet with life in the universe. It has liquid water, a protective atmosphere, and a magnetic field that shields us from harmful solar radiation. About 71% of its surface is covered by oceans, and it has one natural satellite - the Moon.'
    },
    mars: {
      name: 'Mars',
      info: 'Mars, known as the Red Planet due to iron oxide on its surface, has the largest volcano in the Solar System (Olympus Mons) and evidence of ancient water flows. It has two small moons, Phobos and Deimos, and polar ice caps containing water and carbon dioxide.'
    },
    jupiter: {
      name: 'Jupiter',
      info: 'Jupiter is the largest planet in our Solar System, with a mass greater than all other planets combined. It has over 80 moons, including the four large Galilean moons. The Great Red Spot is a storm larger than Earth that has been raging for centuries.'
    },
    saturn: {
      name: 'Saturn',
      info: 'Saturn is famous for its prominent ring system made of ice and rock particles. It is less dense than water and has 83 confirmed moons, including Titan, which has lakes of liquid methane. Its hexagonal storm at the north pole is a unique feature in the Solar System.'
    },
    uranus: {
      name: 'Uranus',
      info: 'Uranus is unique because it rotates on its side, likely due to an ancient collision. It has a faint ring system and 27 known moons. Its atmosphere contains hydrogen, helium, and methane, which gives it its blue-green color. It experiences extreme seasonal variations.'
    },
    neptune: {
      name: 'Neptune',
      info: 'Neptune is the windiest planet with wind speeds up to 2,100 km/h. It has 14 known moons, with Triton being the largest and orbiting backwards. Its deep blue color comes from methane in its atmosphere, and it has faint rings named after astronomers.'
    }
  };

  const handleBodyClick = (bodyId) => {
    setSelectedBody(selectedBody === bodyId ? null : bodyId);
  };

  const handleCloseInfo = () => {
    setSelectedBody(null);
  };

  // Determine size based on screen width
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const getSizes = () => ({
    sun: isMobile ? 50 : 70,
    mercury: isMobile ? 15 : 22,
    venus: isMobile ? 18 : 28,
    earth: isMobile ? 18 : 28,
    mars: isMobile ? 16 : 24,
    jupiter: isMobile ? 35 : 55,
    saturn: isMobile ? 40 : 60,
    uranus: isMobile ? 22 : 35,
    neptune: isMobile ? 22 : 35
  });

  const sizes = getSizes();
  
  return (
    <div className="fixed inset-0 z-10">
      {/* Solar System Container */}
      <div 
        className={`
          h-full w-full flex items-center justify-center p-4
          ${isPortrait ? 'flex-col' : 'flex-row'}
        `}
      >
        {/* Celestial Bodies */}
        <div 
          className={`
            flex items-center justify-center
            ${isPortrait 
              ? 'flex-col space-y-8 h-full' 
              : 'flex-row space-x-6 w-full overflow-x-auto'
            }
          `}
          style={{
            minHeight: isPortrait ? 'auto' : '100vh',
            minWidth: isPortrait ? '100vw' : 'auto'
          }}
        >
          <Sun isSelected={selectedBody === 'sun'} onClick={() => handleBodyClick('sun')} size={sizes.sun} />
          <Mercury isSelected={selectedBody === 'mercury'} onClick={() => handleBodyClick('mercury')} size={sizes.mercury} />
          <Venus isSelected={selectedBody === 'venus'} onClick={() => handleBodyClick('venus')} size={sizes.venus} />
          <Earth isSelected={selectedBody === 'earth'} onClick={() => handleBodyClick('earth')} size={sizes.earth} />
          <Mars isSelected={selectedBody === 'mars'} onClick={() => handleBodyClick('mars')} size={sizes.mars} />
          <Jupiter isSelected={selectedBody === 'jupiter'} onClick={() => handleBodyClick('jupiter')} size={sizes.jupiter} />
          <Saturn isSelected={selectedBody === 'saturn'} onClick={() => handleBodyClick('saturn')} size={sizes.saturn} />
          <Uranus isSelected={selectedBody === 'uranus'} onClick={() => handleBodyClick('uranus')} size={sizes.uranus} />
          <Neptune isSelected={selectedBody === 'neptune'} onClick={() => handleBodyClick('neptune')} size={sizes.neptune} />
        </div>
      </div>

      {/* Information Panel */}
      {selectedBody && (
        <div className="fixed bottom-4 left-4 right-4 md:left-1/2 md:transform md:-translate-x-1/2 md:w-96 z-20">
          <div className="bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-lg p-4 border border-gray-600">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-white text-xl font-bold">{celestialBodiesInfo[selectedBody].name}</h3>
              <button
                onClick={handleCloseInfo}
                className="text-gray-400 hover:text-white text-xl leading-none"
              >
                ×
              </button>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {celestialBodiesInfo[selectedBody].info}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SolarSystem;

