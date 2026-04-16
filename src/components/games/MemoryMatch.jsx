import React, { useState, useEffect } from 'react';
import { Trophy, RotateCcw, Clock } from 'lucide-react';

const ICONS = [
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=150&q=80',
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=150&q=80',
  'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=150&q=80',
  'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=150&q=80',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=150&q=80',
  'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=150&q=80',
  'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=150&q=80',
  'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=150&q=80'
];

const MemoryMatch = ({ onGameOver }) => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [moves, setMoves] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const deck = [...ICONS, ...ICONS]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({ id: index, icon }));
    setCards(deck);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    setMoves(0);
    setTimeElapsed(0);
    setIsPlaying(true);
  };

  const handleCardClick = (index) => {
    if (!isPlaying || flipped.length === 2 || flipped.includes(index) || solved.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const isMatch = cards[newFlipped[0]].icon === cards[newFlipped[1]].icon;
      
      if (isMatch) {
         setSolved([...solved, newFlipped[0], newFlipped[1]]);
         setFlipped([]);
      } else {
         setTimeout(() => {
            setFlipped([]);
         }, 1000);
      }
    }
  };

  const isWin = solved.length === cards.length && cards.length > 0;

  useEffect(() => {
    let timer;
    if (isPlaying && !isWin) {
       timer = setInterval(() => setTimeElapsed(t => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, isWin]);

  useEffect(() => {
     if (isWin && onGameOver) {
        setIsPlaying(false);
        const calculateScore = Math.max(50, 200 - (moves * 5) - (timeElapsed * 2));
        onGameOver(calculateScore);
     }
  }, [isWin]);

  return (
    <div style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
             <div>MOVES: <span style={{ color: 'var(--accent-purple)' }}>{moves}</span></div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={16} /> TIME: <span style={{ color: 'var(--accent-blue)' }}>{timeElapsed}s</span>
             </div>
          </div>
       </div>

       <div style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '15px'
       }}>
          {cards.map((card, idx) => {
             const isFlipped = flipped.includes(idx);
             const isSolved = solved.includes(idx);
             
             return (
                <div 
                   key={card.id}
                   onClick={() => handleCardClick(idx)}
                   style={{
                      aspectRatio: '1/1',
                      background: isFlipped || isSolved ? 'rgba(157, 0, 255, 0.1)' : 'var(--glass-bg)',
                      border: '1px solid',
                      borderColor: isSolved ? 'var(--accent-green)' : (isFlipped ? 'var(--accent-blue)' : 'var(--glass-border)'),
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: isFlipped ? '0 0 15px var(--accent-blue-glow)' : (isSolved ? '0 0 15px rgba(0,255,136,0.3)' : 'none'),
                      overflow: 'hidden'
                   }}
                >
                   {isFlipped || isSolved ? (
                      <img src={card.icon} alt="memory-card" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                   ) : ''}
                </div>
             );
          })}

          {isWin && (
             <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(10, 10, 15, 0.85)',
                backdropFilter: 'blur(4px)',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '15px',
                zIndex: 10
             }}>
                <>
                   <Trophy size={48} color="var(--accent-green)" />
                   <h2 className="gaming-font text-glow-green" style={{ margin: 0, fontSize: '2.5rem' }}>VICTORY</h2>
                   <p style={{ color: 'var(--text-muted)', margin: 0 }}>Completed in {timeElapsed}s with {moves} moves</p>
                </>
                <button className="btn-electric" onClick={initializeGame} style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                   <RotateCcw size={20} /> PLAY AGAIN
                </button>
             </div>
          )}
       </div>
    </div>
  );
};

export default MemoryMatch;
