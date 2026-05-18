import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [[10, 10]];
const INITIAL_DIRECTION = [0, -1];
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<number[][]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<number[]>(INITIAL_DIRECTION);
  const [food, setFood] = useState<number[]>([15, 5]);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: number[][]) => {
    let newFood;
    while (true) {
      newFood = [
        Math.floor(Math.random() * GRID_SIZE),
        Math.floor(Math.random() * GRID_SIZE),
      ];
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment[0] === newFood[0] && segment[1] === newFood[1])) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPlaying(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      
      const { key } = e;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(key)) {
        e.preventDefault();
      }

      const currentDir = directionRef.current;
      
      if ((key === 'ArrowUp' || key === 'w') && currentDir[1] !== 1) directionRef.current = [0, -1];
      if ((key === 'ArrowDown' || key === 's') && currentDir[1] !== -1) directionRef.current = [0, 1];
      if ((key === 'ArrowLeft' || key === 'a') && currentDir[0] !== 1) directionRef.current = [-1, 0];
      if ((key === 'ArrowRight' || key === 'd') && currentDir[0] !== -1) directionRef.current = [1, 0];
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = [head[0] + currentDir[0], head[1] + currentDir[1]];

        // Check collision with walls
        if (
          newHead[0] < 0 ||
          newHead[0] >= GRID_SIZE ||
          newHead[1] < 0 ||
          newHead[1] >= GRID_SIZE
        ) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        // Check collision with self
        if (prevSnake.some(segment => segment[0] === newHead[0] && segment[1] === newHead[1])) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        // do not pop tail
        } else {
          newSnake.pop();
        }

        setDirection(currentDir);
        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);
    
    return () => clearInterval(intervalId);
  }, [isPlaying, gameOver, food, generateFood, score]);

  return (
    <div id="snake-game-container" className="flex flex-col items-center max-w-lg mx-auto w-full">
      
      <div id="snake-score-header" className="flex items-center justify-between w-full mb-4 px-6 py-4 border border-[#ffc896]/10 rounded-2xl bg-[#ff4e00]/5 backdrop-blur-[20px] shadow-xl">
        <h2 id="snake-title" className="text-xl font-display font-bold text-white tracking-wider">
          NEON SNAKE
        </h2>
        <div id="snake-score" className="font-mono text-2xl font-black text-[#ff4e00] drop-shadow-[0_0_8px_rgba(255,78,0,0.6)]">
          {score.toString().padStart(4, '0')}
        </div>
      </div>

      <div id="game-board-wrapper" className="relative w-full aspect-square max-w-[400px] bg-[#050201] border border-[#ff4e00]/30 rounded-2xl shadow-[0_0_30px_rgba(255,78,0,0.15)] overflow-hidden">
        
        {/* Grid Background */}
        <div id="game-grid" className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border border-white/5" />
          ))}
        </div>

        {/* Food */}
        <div 
          id="food-element"
          className="absolute bg-[#e0d8d0] rounded-full shadow-[0_0_12px_rgba(224,216,208,0.8)]"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food[0] / GRID_SIZE) * 100}%`,
            top: `${(food[1] / GRID_SIZE) * 100}%`,
            transform: 'scale(0.8)',
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment[0]}-${segment[1]}-${index}`}
              className={`absolute rounded-sm ${isHead ? 'bg-[#ff7a40] z-10' : 'bg-[#ff4e00]'}`}
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment[0] / GRID_SIZE) * 100}%`,
                top: `${(segment[1] / GRID_SIZE) * 100}%`,
                transform: isHead ? 'scale(1.1)' : 'scale(0.95)',
                boxShadow: `0 0 ${isHead ? '15px rgba(255,122,64,0.6)' : '8px rgba(255,78,0,0.3)'}`,
                borderRadius: isHead ? '4px' : '2px',
              }}
            />
          );
        })}

        {/* Overlay start / game over */}
        {!isPlaying && (
          <div id="game-overlay" className="absolute inset-0 bg-[#0a0502]/80 backdrop-blur-md flex flex-col items-center justify-center z-20">
            {gameOver && (
              <motion.div 
                id="game-over-text"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl font-display font-medium text-[#ff4e00] mb-8 tracking-widest uppercase drop-shadow-[0_0_15px_rgba(255,78,0,0.5)] text-center"
              >
                Game Over
              </motion.div>
            )}
            <button
              id="start-restart-btn"
              onClick={resetGame}
              className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold uppercase tracking-[0.15em] text-sm transition-all shadow-lg active:scale-95"
            >
              {gameOver ? <><RotateCcw size={18} /> Deploy Again</> : <><Play size={18} /> Initialize</>}
            </button>
          </div>
        )}
      </div>

      <div id="game-instructions" className="mt-6 text-[10px] font-mono text-[#e0d8d0]/40 uppercase tracking-[0.2em] text-center px-4 py-2">
        Use W,A,S,D or Arrow Keys
      </div>
    </div>
  );
}
