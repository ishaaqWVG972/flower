import React from 'react';
import { GameState } from '../types';

interface FlowerProps {
  growth: number;
  gameState: GameState;
  onGrow: () => void;
  onAnswer: (answer: boolean) => void;
}

const Flower: React.FC<FlowerProps> = ({ growth, gameState, onGrow, onAnswer }) => {
  const maxGrowth = 5;
  
  // Calculate visual properties based on growth
  const scale = 0.5 + (growth / maxGrowth) * 1.0; 
  const stemHeight = 100 + (growth / maxGrowth) * 200;
  
  // States
  const isDead = gameState === GameState.FAILURE;
  const isSuccess = gameState === GameState.SUCCESS;
  const isAsking = gameState === GameState.ASKING_PERMISSION || gameState === GameState.ASKING_VALENTINE;
  const canGrow = gameState === GameState.GROWING && growth < maxGrowth;

  // Question Text
  let questionText = "";
  if (gameState === GameState.ASKING_PERMISSION) questionText = "Can I ask you a question?";
  if (gameState === GameState.ASKING_VALENTINE) questionText = "Will you be my valentine?";

  return (
    <div className="relative flex flex-col items-center justify-end h-full w-full pb-10">
      
      {/* The Plant Container */}
      <div 
        className={`relative transition-all duration-1000 ease-in-out origin-bottom z-10`}
        style={{
          transform: isDead ? 'rotate(10deg) translateY(20px)' : 'none',
          filter: isDead ? 'grayscale(100%) brightness(50%)' : 'none'
        }}
      >
        
        {/* Flower Head */}
        <div 
            className={`relative z-20 cursor-pointer transition-transform duration-500 ease-in-out`}
            style={{ 
                transform: `scale(${isSuccess ? scale * 1.5 : scale}) rotate(${isDead ? '45deg' : '0deg'})`,
                marginBottom: '-10px' // overlap stem slightly
            }}
            onClick={canGrow ? onGrow : undefined}
        >
          {/* Petals */}
          <div className={`relative w-32 h-32 ${canGrow ? 'hover:scale-105 animate-pulse' : ''} transition-all`}>
            {[0, 60, 120, 180, 240, 300].map((rotation, i) => (
               <div 
                 key={i}
                 className="absolute top-0 left-0 w-full h-full origin-center"
                 style={{ transform: `rotate(${rotation}deg)` }}
               >
                 <div className={`w-12 h-20 mx-auto rounded-full shadow-sm border-2 border-pink-600/20
                    ${isSuccess ? 'bg-gradient-to-t from-red-500 to-pink-500' : 'bg-pink-300'}`} 
                    style={{ marginTop: '-40px' }}
                 />
               </div>
            ))}
            
            {/* Center Face */}
            <div className="absolute inset-0 m-auto w-16 h-16 bg-yellow-300 rounded-full shadow-inner border-4 border-yellow-400 flex items-center justify-center z-20 overflow-hidden">
               {/* Cute Kawaii Face */}
               <div className="relative w-full h-full">
                  {isDead ? (
                    // Dead Eyes (X X)
                    <>
                        <div className="absolute top-4 left-3 text-slate-800 font-bold text-lg">X</div>
                        <div className="absolute top-4 right-3 text-slate-800 font-bold text-lg">X</div>
                        <div className="absolute top-9 left-1/2 -translate-x-1/2 w-4 h-2 bg-transparent border-t-2 border-slate-800 rounded-full"></div>
                    </>
                  ) : (
                    // Alive Face
                    <>
                        {/* Eyes */}
                        <div className="absolute top-5 left-3 w-3 h-4 bg-slate-900 rounded-full">
                             <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                        <div className="absolute top-5 right-3 w-3 h-4 bg-slate-900 rounded-full">
                             <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>

                        {/* Cheeks */}
                        <div className="absolute top-8 left-2 w-3 h-1.5 bg-pink-400/40 rounded-full"></div>
                        <div className="absolute top-8 right-2 w-3 h-1.5 bg-pink-400/40 rounded-full"></div>

                        {/* Mouth */}
                        <div className="absolute top-8 left-1/2 -translate-x-1/2">
                            {isSuccess ? (
                                // Big Open Smile :D
                                <div className="w-5 h-4 bg-red-900 rounded-b-full overflow-hidden">
                                    <div className="absolute bottom-[-3px] left-1/2 -translate-x-1/2 w-3 h-3 bg-pink-400 rounded-full"></div>
                                </div>
                            ) : (
                                // Cute Smile :)
                                <div className="w-4 h-2 border-b-2 border-slate-900 rounded-b-full"></div>
                            )}
                        </div>
                    </>
                  )}
               </div>
            </div>
          </div>
          
          {canGrow && (
            <div className="absolute -top-12 w-full text-center text-white font-bold drop-shadow-md animate-bounce">
                Click me!
            </div>
          )}
        </div>

        {/* Stem */}
        <div 
          className="bg-green-600 mx-auto rounded-full shadow-xl transition-all duration-500 relative z-10"
          style={{ 
            width: '16px', 
            height: `${stemHeight}px` 
          }}
        >
            {/* Leaves */}
            {growth >= 2 && (
                <div className="absolute top-1/3 -left-12 w-16 h-8 bg-green-500 rounded-tr-3xl rounded-bl-3xl transform -rotate-12 shadow-sm border border-green-700/20 origin-right transition-all duration-500 hover:scale-110" />
            )}
            {growth >= 4 && (
                <div className="absolute top-2/3 -right-12 w-16 h-8 bg-green-500 rounded-tl-3xl rounded-br-3xl transform rotate-12 shadow-sm border border-green-700/20 origin-left transition-all duration-500 hover:scale-110" />
            )}
        </div>

        {/* Branch Options (Absolute to stem container, but high Z-index) */}
        {isAsking && (
            <div className="absolute bottom-[180px] left-1/2 -translate-x-1/2 w-[500px] h-[100px] pointer-events-none z-50">
                {/* Left Branch (Yes) */}
                <div 
                    className="absolute left-[10%] top-0 cursor-pointer pointer-events-auto group hover:scale-110 transition-transform duration-200"
                    onClick={() => onAnswer(true)}
                >
                    <div className="relative">
                        {/* Branch SVG */}
                        <svg width="150" height="80" viewBox="0 0 150 80" className="absolute -right-2 top-8 overflow-visible pointer-events-none">
                             <path d="M140,80 Q80,60 10,10" fill="none" stroke="#5D4037" strokeWidth="8" strokeLinecap="round" />
                        </svg>
                        
                        {/* Button */}
                        <div className="relative z-10 bg-green-500 text-white px-8 py-3 rounded-full text-xl font-bold shadow-lg border-4 border-green-600 group-hover:bg-green-400">
                            YES
                        </div>
                    </div>
                </div>

                {/* Right Branch (No) */}
                <div 
                    className="absolute right-[10%] top-0 cursor-pointer pointer-events-auto group hover:scale-110 transition-transform duration-200"
                    onClick={() => onAnswer(false)}
                >
                    <div className="relative">
                        {/* Branch SVG */}
                        <svg width="150" height="80" viewBox="0 0 150 80" className="absolute -left-2 top-8 overflow-visible pointer-events-none">
                             <path d="M10,80 Q70,60 140,10" fill="none" stroke="#5D4037" strokeWidth="8" strokeLinecap="round" />
                        </svg>
                        
                        {/* Button */}
                        <div className="relative z-10 bg-red-500 text-white px-8 py-3 rounded-full text-xl font-bold shadow-lg border-4 border-red-600 group-hover:bg-red-400">
                            NO
                        </div>
                    </div>
                </div>
            </div>
        )}

      </div>
      
      {/* Interaction Area / Questions - MOVED AFTER PLANT FOR Z-INDEX STACKING */}
      <div className="absolute top-[15%] z-[60] w-full flex flex-col items-center pointer-events-none">
         {(isAsking || isSuccess) && (
            <div className={`mb-8 p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-pink-200 transition-all duration-500 transform pointer-events-auto ${isSuccess ? 'scale-125 bg-pink-50/95' : 'scale-100'}`}>
              <h1 className={`text-2xl md:text-4xl font-bold text-center drop-shadow-sm ${isSuccess ? 'text-pink-600' : 'text-slate-700'}`}>
                {isSuccess ? "YAY! Happy Valentine's Day! ❤️" : questionText}
              </h1>
            </div>
         )}
      </div>

      {/* Ground/Grass */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-green-800 to-green-600 z-10 rounded-t-[50%_20px]"></div>
    </div>
  );
};

export default Flower;