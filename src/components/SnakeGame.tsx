import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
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
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrows
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && isGameOver) {
        resetGame();
        return;
      }
      
      if (e.key === ' ' && !isGameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (isGameOver || isPaused) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver, isPaused]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prev) => {
        const head = prev[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y
        };

        // Check collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prev;
        }

        // Check collision with self
        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail
        }

        setDirection(directionRef.current);
        return newSnake;
      });
    };

    // Speed curve
    const speed = Math.max(50, 150 - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    
    return () => clearInterval(interval);
  }, [isGameOver, isPaused, food, generateFood, score]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-[440px] mb-4 uppercase text-sm tracking-widest font-bold">
        <div className="neon-text-green bg-green-900/20 px-4 py-2 border border-[#39ff14]/30 shadow-[0_0_10px_rgba(57,255,20,0.1)]">
          Score: {score.toString().padStart(4, '0')}
        </div>
        <div className={`px-4 py-2 border text-zinc-300 ${isPaused ? 'border-[#ff00ff] neon-text-pink bg-pink-900/20' : 'border-zinc-800 bg-zinc-900/50'}`}>
          {isPaused ? 'PAUSED' : 'SYSTEM ONLINE'}
        </div>
      </div>
      
      <div 
        className="relative bg-[rgba(0,0,0,0.8)] border-[3px] neon-box-green"
        style={{ 
          width: 440, 
          height: 440,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Render Food */}
        <div 
          className="flex items-center justify-center"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        >
          <div className="w-[22px] h-[22px] bg-[#ff00ff] rounded-full shadow-[0_0_10px_#ff00ff]" />
        </div>
        
        {/* Render Snake */}
        {snake.map((segment, i) => {
          const isHead = i === 0;
          return (
            <div 
              key={`${segment.x}-${segment.y}-${i}`}
              className="flex items-center justify-center"
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
              }}
            >
              <div 
                className={`w-[22px] h-[22px] ${
                  isHead ? 'bg-[#39ff14] rounded-sm shadow-[0_0_8px_#39ff14] z-10' : 'bg-[rgba(57,255,20,0.6)]'
                }`}
              />
            </div>
          );
        })}

        {isGameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 backdrop-blur-sm shadow-[inset_0_0_50px_rgba(255,0,255,0.2)]">
            <h2 className="text-4xl font-black neon-text-pink mb-2 tracking-[0.1em]">SYSTEM FAILURE</h2>
            <p className="text-zinc-400 mb-8 uppercase tracking-[0.2em] font-medium text-sm">Final Score: <span className="neon-text-green font-bold text-lg">{score}</span></p>
            <button 
              onClick={resetGame}
              className="px-8 py-3 border border-[#39ff14] neon-text-green hover:bg-[#39ff14] hover:text-black font-black uppercase tracking-[0.2em] transition-all shadow-[0_0_15px_rgba(57,255,20,0.5)]"
            >
              Reboot System
            </button>
          </div>
        )}
        
        {!isGameOver && isPaused && (
           <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20 backdrop-blur-md">
            <h2 className="text-4xl font-black neon-text-pink tracking-[0.3em]">PAUSED</h2>
          </div>
        )}
      </div>
      
      <div className="mt-5 text-xs text-[#444] uppercase tracking-widest text-center">
        USE ARROW KEYS TO NAVIGATE THE MATRIX <br/> SPACE TO PAUSE
      </div>
    </div>
  );
}
