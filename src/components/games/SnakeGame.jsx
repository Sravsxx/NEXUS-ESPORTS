import React, { useState, useEffect, useRef } from 'react';
import { RefreshCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [[10, 10]];

const SnakeGame = ({ onGameOver }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [dir, setDir] = useState([0, -1]); // moving up currently
  const [food, setFood] = useState([5, 5]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [difficulty, setDifficulty] = useState(null); // 'Slow', 'Normal', 'Fast'
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (isGameOver && onGameOver) {
       onGameOver(score);
    }
  }, [isGameOver]);

  const keyRef = useRef(dir);

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (keyRef.current[1] !== 1) keyRef.current = [0, -1];
          break;
        case 'ArrowDown':
        case 's':
          if (keyRef.current[1] !== -1) keyRef.current = [0, 1];
          break;
        case 'ArrowLeft':
        case 'a':
          if (keyRef.current[0] !== 1) keyRef.current = [-1, 0];
          break;
        case 'ArrowRight':
        case 'd':
          if (keyRef.current[0] !== -1) keyRef.current = [1, 0];
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isPaused || isGameOver) return;
    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const newHead = [
          prevSnake[0][0] + keyRef.current[0],
          prevSnake[0][1] + keyRef.current[1]
        ];

        // Hit Wall Check
        if (newHead[0] < 0 || newHead[0] >= GRID_SIZE || newHead[1] < 0 || newHead[1] >= GRID_SIZE) {
          setIsGameOver(true);
          return prevSnake;
        }
        
        // Hit Self Check
        for (let segment of prevSnake) {
          if (newHead[0] === segment[0] && newHead[1] === segment[1]) {
            setIsGameOver(true);
            return prevSnake;
          }
        }

        const newSnake = [newHead, ...prevSnake];
        // Eat food check
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setScore(s => s + 10);
          setFood([
             Math.floor(Math.random() * GRID_SIZE),
             Math.floor(Math.random() * GRID_SIZE)
          ]);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, Math.max(30, (difficulty === 'Slow' ? 250 : (difficulty === 'Fast' ? 80 : 150)) - Math.floor(score / 50) * 10));
    return () => clearInterval(interval);
  }, [isPaused, isGameOver, food, difficulty, score]);

  const startGame = (diff) => {
     setDifficulty(diff);
     setHasStarted(true);
     setIsPaused(false);
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDir([0, -1]);
    keyRef.current = [0, -1];
    setFood([5, 5]);
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  if (!hasStarted) {
    return (
      <div style={{ textAlign: 'center', maxWidth: '400px' }}>
        <h3 className="gaming-font text-glow-green" style={{ fontSize: '2rem', marginBottom: '20px' }}>Select Difficulty</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button className="btn-outline" onClick={() => startGame('Slow')} style={{ padding: '15px', fontSize: '1.2rem', borderColor: 'var(--accent-green)' }}>Easy (Slow)</button>
          <button className="btn-outline" onClick={() => startGame('Normal')} style={{ padding: '15px', fontSize: '1.2rem', borderColor: 'var(--accent-blue)' }}>Medium (Normal)</button>
          <button className="btn-outline" onClick={() => startGame('Fast')} style={{ padding: '15px', fontSize: '1.2rem', borderColor: 'var(--accent-red)' }}>Hard (Fast)</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '15px' }}>
         <div>SCORE: <span style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>{score}</span></div>
      </div>

      <div style={{ 
        position: 'relative',
        width: '400px', 
        height: '400px', 
        background: '#0a0a0f',
        border: '2px solid var(--glass-border)',
        borderRadius: '8px',
        boxShadow: '0 0 20px rgba(0, 255, 136, 0.1)'
      }}>
        {snake.map((segment, i) => (
          <div 
            key={i}
            style={{
              position: 'absolute',
              top: `${(segment[1] / GRID_SIZE) * 100}%`,
              left: `${(segment[0] / GRID_SIZE) * 100}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              background: i === 0 ? 'var(--accent-green)' : 'rgba(0, 255, 136, 0.6)',
              borderRadius: i === 0 ? '4px' : '2px',
              boxShadow: i === 0 ? '0 0 10px var(--accent-green)' : 'none'
            }}
          />
        ))}

        <div 
          style={{
             position: 'absolute',
             top: `${(food[1] / GRID_SIZE) * 100}%`,
             left: `${(food[0] / GRID_SIZE) * 100}%`,
             width: `${100 / GRID_SIZE}%`,
             height: `${100 / GRID_SIZE}%`,
             background: 'var(--accent-red)',
             borderRadius: '50%',
             boxShadow: '0 0 10px var(--accent-red)'
          }}
        />

        {(isPaused || isGameOver) && (
           <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px'
           }}>
              {isGameOver && <h2 className="gaming-font text-glow-red" style={{ color: 'var(--accent-red)' }}>GAME OVER</h2>}
              <button className="btn-electric" onClick={resetGame} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg, var(--accent-green), var(--bg-primary))' }}>
                 {isGameOver ? <RefreshCcw size={20} /> : <Play size={20} />} 
                 {isGameOver ? 'Play Again' : 'Start Game'}
              </button>
           </div>
        )}
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '15px' }}>Use WASD or Arrow Keys to move.</p>
    </div>
  );
};

export default SnakeGame;
