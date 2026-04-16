import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTournament } from '../context/TournamentContext';
import BackButton from '../components/BackButton';
import TicTacToeOnline from '../components/games/TicTacToeOnline';
import SnakeGame from '../components/games/SnakeGame';
import MemoryMatch from '../components/games/MemoryMatch';

const TournamentGame = () => {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const { rawMatches, updateMatch } = useTournament();
  const match = rawMatches.find(m => m.id === matchId);

  const [activeGame, setActiveGame] = useState(null);
  
  // For selecting who is sitting at this current device
  const [playingAs, setPlayingAs] = useState(null); // 'team1' or 'team2'

  // Offline game state
  const [team1Score, setTeam1Score] = useState(null);
  const [team2Score, setTeam2Score] = useState(null);
  const [currentTurn, setCurrentTurn] = useState(1);

  useEffect(() => {
    if (match && !activeGame) {
      const gameMap = {
        'Tic-Tac-Toe': 'tictactoe',
        'Snake': 'snake',
        'Memory Match': 'memory'
      };

      if (gameMap[match.game]) {
         setActiveGame(gameMap[match.game]);
      } else {
         const games = ['tictactoe', 'snake', 'memory'];
         const random = games[Math.floor(Math.random() * games.length)];
         setActiveGame(random);
      }
    }
  }, [match]);

  if (!match) return <div style={{ padding: '2rem' }}><h2 className="gaming-font">MATCH NOT FOUND</h2><BackButton/></div>;

  const handleOfflineGameFinish = (finalScore) => {
    if (currentTurn === 1) {
      setTeam1Score(finalScore);
      setCurrentTurn(2);
      alert(`Team 1 scored ${finalScore}. Now it's Team 2's turn.`);
    } else {
      setTeam2Score(finalScore);
      let status = 'completed';
      let updates = { status, score1: team1Score, score2: finalScore };
      
      if (team1Score === finalScore) {
          updates.score1 += 1;
      }

      updateMatch(match.id, updates);
      alert(`Team 2 scored ${finalScore}. Match Finished!`);
      navigate('/matches');
    }
  };

  const wrapOfflineGame = (GameComponent) => {
    return (
       <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 className="gaming-font text-glow-blue" style={{ marginBottom: '10px' }}>
            {currentTurn === 1 ? match.team1.name : match.team2.name}'s Turn!
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>Get the highest score to win the match component.</p>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
             <div className="glass-panel" style={{ padding: '10px 20px', border: currentTurn === 1 ? '2px solid var(--accent-blue)' : '' }}>
                {match.team1.name}: {team1Score !== null ? team1Score : 'Wait'}
             </div>
             <div className="glass-panel" style={{ padding: '10px 20px', border: currentTurn === 2 ? '2px solid var(--accent-blue)' : '' }}>
                {match.team2.name}: {team2Score !== null ? team2Score : 'Wait'}
             </div>
          </div>
          
          <div style={{ position: 'relative' }}>
             <GameComponent onGameOver={(finalScore) => handleOfflineGameFinish(finalScore)} />
          </div>
       </div>
    );
  };

  return (
    <div className="fade-in" style={{ padding: '2rem' }}>
       <BackButton />
       <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <h3 className="gaming-font text-glow-purple">OFFICIAL TOURNAMENT MATCH</h3>
          <h1 className="gaming-font" style={{ margin: '10px 0' }}>{match.team1.name} VS {match.team2.name}</h1>
       </div>

       {/* Ask who they are prior to starting online multiplayer */}
       {activeGame === 'tictactoe' && !playingAs && (
          <div className="glass-panel" style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
             <h2 className="gaming-font text-glow-blue" style={{ marginBottom: '20px' }}>SELECT YOUR SQUAD</h2>
             <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Which team are you representing on this device?</p>
             <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                <button className="btn-electric" onClick={() => setPlayingAs('team1')} style={{ flex: 1, padding: '20px', fontSize: '1.2rem' }}>
                   {match.team1.name}
                </button>
                <button className="btn-electric" onClick={() => setPlayingAs('team2')} style={{ flex: 1, padding: '20px', fontSize: '1.2rem', borderColor: 'var(--accent-red)', color: 'var(--accent-red)', textShadow: '0 0 10px rgba(255, 0, 76, 0.5)', boxShadow: '0 0 15px rgba(255, 0, 76, 0.2)' }}>
                   {match.team2.name}
                </button>
             </div>
          </div>
       )}

       {((activeGame === 'tictactoe' && playingAs) || activeGame !== 'tictactoe') && (
          <div className="glass-panel" style={{ padding: '30px', minHeight: '500px', display: 'flex', justifyContent: 'center' }}>
            {activeGame === 'tictactoe' && (
               <div style={{ textAlign: 'center', width: '100%' }}>
                  <h3 className="gaming-font text-glow-blue" style={{ marginBottom: '15px' }}>GAME MODE: TIC-TAC-TOE</h3>
                  <p style={{ marginBottom: '20px', color: 'var(--text-muted)' }}>
                     Live match! You are playing as <strong>{playingAs === 'team1' ? match.team1.name : match.team2.name}</strong>.
                  </p>
                  <TicTacToeOnline 
                     matchId={match.id}
                     teamName={playingAs === 'team1' ? match.team1.name : match.team2.name}
                     isHost={playingAs === 'team1'} 
                     onGameOver={(team1Wins) => {
                         // We determine actual score based on who won
                         let s1 = team1Wins ? 3 : 0;
                         let s2 = !team1Wins ? 3 : 0;
                         // Hacky tie handling: if team1Wins is null/undefined
                         if (team1Wins === 'draw') { s1 = 1; s2 = 1; }
                         updateMatch(match.id, { status: 'completed', score1: s1, score2: s2 });
                         navigate('/matches');
                     }} 
                  />
               </div>
            )}
             {activeGame === 'snake' && wrapOfflineGame(SnakeGame)}
             {activeGame === 'memory' && wrapOfflineGame(MemoryMatch)}
          </div>
       )}
    </div>
  );
};

export default TournamentGame;
