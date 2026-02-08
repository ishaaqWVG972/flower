import React, { useState, useEffect } from 'react';
import Sky from './components/Sky';
import Flower from './components/Flower';
import { GameState, Weather } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.GROWING);
  const [growth, setGrowth] = useState<number>(1);
  const [weather, setWeather] = useState<Weather>(Weather.SUNNY);

  const handleGrow = () => {
    if (growth < 5) {
      setGrowth(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (growth === 5 && gameState === GameState.GROWING) {
      const timer = setTimeout(() => {
        setGameState(GameState.ASKING_PERMISSION);
      }, 500); // Small delay for effect
      return () => clearTimeout(timer);
    }
  }, [growth, gameState]);

  const handleAnswer = (answer: boolean) => {
    if (gameState === GameState.ASKING_PERMISSION) {
      if (answer) {
        setGameState(GameState.ASKING_VALENTINE);
      } else {
        setGameState(GameState.FAILURE);
        setWeather(Weather.RAINY);
      }
    } else if (gameState === GameState.ASKING_VALENTINE) {
      if (answer) {
        setGameState(GameState.SUCCESS);
        setWeather(Weather.GLORIOUS);
      } else {
        setGameState(GameState.FAILURE);
        setWeather(Weather.RAINY);
      }
    }
  };

  const resetGame = () => {
    setGameState(GameState.GROWING);
    setGrowth(1);
    setWeather(Weather.SUNNY);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Sky weather={weather} />
      
      <div className="relative z-10 w-full h-full flex flex-col justify-end">
        <Flower 
          growth={growth} 
          gameState={gameState} 
          onGrow={handleGrow} 
          onAnswer={handleAnswer}
        />
      </div>

      {gameState === GameState.FAILURE && (
        <button 
            onClick={resetGame}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-white text-slate-800 px-6 py-3 rounded-full font-bold shadow-2xl hover:bg-gray-100 transition-colors"
        >
            Try Again?
        </button>
      )}
    </div>
  );
};

export default App;