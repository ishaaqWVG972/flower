import React, { useEffect, useState } from 'react';
import { Weather } from '../types';

interface SkyProps {
  weather: Weather;
}

const Sky: React.FC<SkyProps> = ({ weather }) => {
  const [raindrops, setRaindrops] = useState<number[]>([]);

  useEffect(() => {
    if (weather === Weather.RAINY) {
      // Create initial raindrops
      const drops = Array.from({ length: 100 }, (_, i) => i);
      setRaindrops(drops);
    } else {
      setRaindrops([]);
    }
  }, [weather]);

  const getBackgroundClass = () => {
    switch (weather) {
      case Weather.RAINY:
        return 'bg-slate-800 transition-colors duration-1000';
      case Weather.GLORIOUS:
        return 'bg-gradient-to-b from-yellow-200 via-orange-100 to-blue-200 transition-colors duration-1000';
      case Weather.SUNNY:
      default:
        return 'bg-gradient-to-b from-sky-300 to-blue-100 transition-colors duration-1000';
    }
  };

  return (
    <div className={`absolute inset-0 z-0 overflow-hidden ${getBackgroundClass()}`}>
      {/* Sun */}
      <div
        className={`absolute top-10 right-10 transition-all duration-1000 ease-in-out
          ${weather === Weather.RAINY ? 'opacity-0 translate-y-20' : 'opacity-100'}
          ${weather === Weather.GLORIOUS ? 'scale-150 text-yellow-400' : 'text-yellow-300'}
        `}
      >
        <svg width="100" height="100" viewBox="0 0 100 100" className={weather === Weather.GLORIOUS ? 'sun-rays' : ''}>
          <circle cx="50" cy="50" r="20" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="50"
                y1="50"
                x2="50"
                y2="10"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Clouds */}
      <div className={`absolute top-20 left-20 text-white transition-all duration-1000 ${weather === Weather.RAINY ? 'opacity-30 text-slate-500' : 'opacity-80'}`}>
         <svg width="100" height="60" viewBox="0 0 100 60" fill="currentColor">
            <path d="M10,40 Q10,20 30,20 Q40,5 60,15 Q80,5 90,30 Q100,30 100,50 Q100,60 80,60 L20,60 Q0,60 10,40" />
         </svg>
      </div>
      
      <div className={`absolute top-40 right-1/3 text-white transition-all duration-1000 ${weather === Weather.RAINY ? 'opacity-40 text-slate-600' : 'opacity-60'}`}>
         <svg width="80" height="50" viewBox="0 0 100 60" fill="currentColor">
            <path d="M10,40 Q10,20 30,20 Q40,5 60,15 Q80,5 90,30 Q100,30 100,50 Q100,60 80,60 L20,60 Q0,60 10,40" />
         </svg>
      </div>

      {/* Rain */}
      {weather === Weather.RAINY && raindrops.map((i) => (
        <div
          key={i}
          className="rain-drop"
          style={{
            left: `${Math.random() * 100}vw`,
            animationDuration: `${0.5 + Math.random() * 0.5}s`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
};

export default Sky;