import React, { useState } from 'react';
import { Gamepad2, ArrowLeft, Trophy, Medal } from 'lucide-react';
import TicTacToeOnline from '../components/games/TicTacToeOnline';
import SnakeGame from '../components/games/SnakeGame';
import MemoryMatch from '../components/games/MemoryMatch';
import BackButton from '../components/BackButton';

const Arcade = () => {
  const [activeGame, setActiveGame] = useState(null);
  const [leaderboards, setLeaderboards] = useState(() => {
     const saved = localStorage.getItem('esports_arcade_highscores');
     return saved ? JSON.parse(saved) : {};
  });

  const games = [
    { id: 'tictactoe', name: 'Neon Tic-Tac-Toe', desc: 'Real-time Multiplayer Matchmaking', color: 'var(--accent-blue)', component: (ScoreCb) => <TicTacToeOnline onGameOver={ScoreCb} /> },
    { id: 'snake', name: 'Cyber Snake', desc: 'Classic Retro Time Attack', color: 'var(--accent-green)', component: (ScoreCb) => <SnakeGame onGameOver={ScoreCb} /> },
    { id: 'memory', name: 'Memory Match', desc: 'Brain endurance test', color: 'var(--accent-purple)', component: (ScoreCb) => <MemoryMatch onGameOver={ScoreCb} /> }
  ];

  const handleGameOver = (score) => {
      // Tic Tac Toe multiplayer doesn't need local high scores usually, skip or record standard
      if (!games.find(g => g.id === activeGame)) return;
      if (activeGame === 'tictactoe') return; 

      if (score > 0) {
          const newH = { ...leaderboards };
          if (!newH[activeGame]) newH[activeGame] = [];
          newH[activeGame].push(score);
          newH[activeGame].sort((a,b) => b - a);
          newH[activeGame] = newH[activeGame].slice(0, 5); // Keep top 5
          setLeaderboards(newH);
          localStorage.setItem('esports_arcade_highscores', JSON.stringify(newH));
      }
  };

  if (activeGame) {
    const gameData = games.find(g => g.id === activeGame);
    return (
      <div className="fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
           <button onClick={() => setActiveGame(null)} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ArrowLeft size={16} /> Back to Arcade
           </button>
           <h2 className="gaming-font text-glow-purple">{gameData.name}</h2>
        </div>
        <div className="glass-panel" style={{ flex: 1, padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '600px' }}>
           {gameData.component(handleGameOver)}
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ height: '100%' }}>
      <BackButton />
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1 className="gaming-font text-glow-blue" style={{ fontSize: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
          <Gamepad2 size={40} color="var(--accent-purple)" />
          GLOBAL ARCADE HUB
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Play instantly. Compete globally. Connect with friends.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px' }}>
        {games.map(game => (
          <div 
            key={game.id} 
            className="glass-panel-interactive" 
            style={{ padding: '30px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}
            onClick={() => setActiveGame(game.id)}
          >
             <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `rgba(0,0,0,0.5)`, border: `2px solid ${game.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 20px ${game.color}` }}>
                <Gamepad2 size={40} color={game.color} />
             </div>
             <h3 className="gaming-font" style={{ fontSize: '1.8rem', margin: 0, color: 'white' }}>{game.name}</h3>
             <p style={{ color: 'var(--text-muted)' }}>{game.desc}</p>
             <button className="btn-electric" style={{ marginTop: '10px', background: `linear-gradient(135deg, ${game.color}, var(--bg-primary))` }}>
                PLAY NOW
             </button>
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ marginTop: '40px', padding: '30px' }}>
        <h3 className="gaming-font" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-main)', marginBottom: '10px' }}>
          <Trophy size={25} color="gold" />
          GLOBAL ARCADE HIGH SCORES
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>Personal best scores recorded persistently in offline mode.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
           {games.filter(g => g.id !== 'tictactoe').map(g => (
             <div key={g.id} style={{ background: 'rgba(0,0,0,0.4)', padding: '15px', borderRadius: '12px', border: `1px solid ${g.color}33` }}>
                <h4 style={{ color: g.color, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                   <Medal size={16} /> {g.name}
                </h4>
                {leaderboards[g.id] && leaderboards[g.id].length > 0 ? (
                   <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'white' }}>
                      {leaderboards[g.id].map((score, i) => (
                         <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <span style={{ color: i === 0 ? 'gold' : 'var(--text-muted)' }}>#{i+1}</span>
                            <strong className="gaming-font" style={{ letterSpacing: '1px' }}>{score}</strong>
                         </li>
                      ))}
                   </ul>
                ) : (
                   <span style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.8rem' }}>No Scores Available</span>
                )}
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Arcade;
