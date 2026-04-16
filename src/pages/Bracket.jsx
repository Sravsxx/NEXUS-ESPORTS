import React from 'react';
import { useTournament } from '../context/TournamentContext';
import { motion } from 'framer-motion';
import { Share2, Zap, RefreshCcw } from 'lucide-react';

const Bracket = () => {
  const { teams, matches, generateBracket, resetGameData, selectedGame } = useTournament();

  const handleGenerate = () => {
    if (selectedGame === 'All Games') {
      alert("Please select a specific game from the sidebar before initializing.");
      return;
    }
    if(teams.length >= 2) {
      generateBracket();
    } else {
      alert(`Need at least 2 teams registered for ${selectedGame} to generate a bracket.`);
    }
  };

  const isTournamentComplete = matches.length > 0 && matches.every(m => m.status === 'completed');
  let tournamentWinner = null;
  if (isTournamentComplete) {
     const maxRound = Math.max(...matches.map(m => m.round));
     const finalMatch = matches.filter(m => m.round === maxRound).reverse().find(m => m.score1 !== m.score2); // decisive match
     if (finalMatch) {
       tournamentWinner = finalMatch.score1 > finalMatch.score2 ? finalMatch.team1 : finalMatch.team2;
     }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="gaming-font text-glow-purple" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
            TOURNAMENT BRACKET
            {selectedGame !== 'All Games' && (
              <span style={{ fontSize: '1rem', background: 'var(--accent-purple)', padding: '5px 12px', borderRadius: '20px', color: 'white' }}>
                {selectedGame}
              </span>
            )}
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>View the tournament flow and matchups.</p>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          {selectedGame !== 'All Games' && matches.length > 0 && (
             <motion.button 
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="btn-outline" 
               onClick={resetGameData}
               style={{ color: 'var(--accent-red)', borderColor: 'rgba(255, 51, 102, 0.4)' }}
             >
               <RefreshCcw size={18} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'middle' }} />
               RESET DATA
             </motion.button>
          )}
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px var(--accent-purple)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-electric" 
            onClick={handleGenerate} 
            disabled={selectedGame === 'All Games' || teams.filter(t => t.game === selectedGame).length < 2 || matches.length > 0}
            title={matches.length > 0 ? "Bracket already generated." : "Generate bracket from teams."}
          >
            <Zap size={18} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'middle' }} />
            GENERATE BRACKET
          </motion.button>
        </div>
      </header>

      {selectedGame === 'All Games' ? (
        <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', border: '1px dashed var(--accent-blue)' }}>
          <Share2 size={50} color="var(--accent-blue)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h2 className="gaming-font">DIVISION REQUIRED</h2>
          <p style={{ color: 'var(--text-muted)' }}>Please select a specific game division from the sidebar to view or generate its bracket.</p>
        </div>
      ) : matches.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', border: '1px dashed var(--accent-purple)' }}>
          <Share2 size={50} color="var(--accent-purple)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h2 className="gaming-font">NO BRACKET GENERATED</h2>
          <p style={{ color: 'var(--text-muted)' }}>Generate the bracket to start the tournament with the {teams.filter(t => t.game === selectedGame).length} teams in this division.</p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto', padding: '2rem 0' }}>
          <div style={{ display: 'flex', gap: '4rem' }}>
            {/* Group matches by round */}
            {Object.entries(
              matches.reduce((acc, match) => {
                const r = match.round || 1;
                acc[r] = acc[r] || [];
                acc[r].push(match);
                return acc;
              }, {})
            ).map(([roundStr, roundMatches]) => {
              const roundNum = parseInt(roundStr);
              // Calculate a label
              let label = `ROUND ${roundNum}`;
              if (roundMatches.some(m => m.isRematch)) label += ' REMATCH';
              
              return (
              <div key={roundNum} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', minWidth: '300px', justifyContent: 'center' }}>
                <h3 className="gaming-font" style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem', letterSpacing: '2px' }}>{label}</h3>
                {roundMatches.map((match, index) => (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0, x: -50 }} 
                    whileInView={{ scale: 1, opacity: 1, x: 0 }} 
                    viewport={{ once: true, margin: '-50px' }}
                    whileHover={{ scale: 1.05, filter: 'brightness(1.2)' }}
                    transition={{ delay: index * 0.1, type: 'spring' }}
                    key={match.id} className="glass-panel" style={{ position: 'relative' }}
                  >
                    {/* Connector Line (don't show for Final round) */}
                    {roundMatches.length > 1 && <div style={{ position: 'absolute', right: '-2rem', top: '50%', width: '2rem', height: '2px', background: 'var(--glass-border)' }}></div>}

                    <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'rgba(0,0,0,0.4)', borderRadius: '6px', borderLeft: match.score1 > match.score2 && match.status === 'completed' ? '3px solid var(--accent-green)' : '3px solid transparent' }}>
                        <span style={{ fontWeight: match.score1 > match.score2 && match.status === 'completed' ? 'bold' : 'normal', color: match.score1 > match.score2 && match.status === 'completed' ? 'var(--accent-green)' : 'white' }}>{match.team1.name}</span>
                        <span className="gaming-font" style={{ fontSize: '1.2rem', color: match.score1 > match.score2 && match.status === 'completed' ? 'var(--accent-green)' : 'white' }}>{match.score1}</span>
                      </div>
                      <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 'bold' }}>VS</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'rgba(0,0,0,0.4)', borderRadius: '6px', borderLeft: match.score2 > match.score1 && match.status === 'completed' ? '3px solid var(--accent-green)' : '3px solid transparent' }}>
                        <span style={{ fontWeight: match.score2 > match.score1 && match.status === 'completed' ? 'bold' : 'normal', color: match.score2 > match.score1 && match.status === 'completed' ? 'var(--accent-green)' : 'white' }}>{match.team2.name}</span>
                        <span className="gaming-font" style={{ fontSize: '1.2rem', color: match.score2 > match.score1 && match.status === 'completed' ? 'var(--accent-green)' : 'white' }}>{match.score2}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      STATUS: <span style={{ color: match.status === 'live' ? 'var(--accent-red)' : match.status === 'completed' ? 'var(--accent-green)' : 'var(--accent-blue)', textTransform: 'uppercase' }}>{match.status}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )})}
            
            {/* Conditional Mock Future Rounds to show advancement path visually */}
            {matches.length > 0 && !isTournamentComplete && (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', minWidth: '300px', justifyContent: 'center' }}>
                 <h3 className="gaming-font" style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem', letterSpacing: '2px' }}>UPCOMING MATCHES</h3>
                 <div className="glass-panel" style={{ position: 'relative', opacity: 0.5, filter: 'grayscale(1)', borderStyle: 'dashed' }}>
                   <div style={{ position: 'absolute', left: '-2rem', top: '50%', width: '2rem', height: '2px', background: 'var(--glass-border)' }}></div>
                   <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                     Waiting for results
                   </div>
                 </div>
               </div>
            )}

            {/* Display the WINNER if the tournament is completely finished */}
            {isTournamentComplete && tournamentWinner && (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', minWidth: '300px', justifyContent: 'center' }}>
                 <h3 className="gaming-font" style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem', letterSpacing: '2px' }}>WINNER</h3>
                 <motion.div 
                   initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }}
                   className="glass-panel animate-pulse-glow" 
                   style={{ position: 'relative', padding: '2rem', textAlign: 'center', border: '2px solid var(--accent-green)', boxShadow: '0 0 30px rgba(0,255,136,0.3)', background: 'linear-gradient(to bottom, rgba(0,255,136,0.1), transparent)' }}
                 >
                   <div style={{ position: 'absolute', left: '-2rem', top: '50%', width: '2rem', height: '2px', background: 'var(--accent-green)' }}></div>
                   <h2 className="gaming-font text-glow-purple" style={{ fontSize: '2rem', color: 'var(--accent-green)', textShadow: '0 0 10px var(--accent-green)' }}>{tournamentWinner.name}</h2>
                   <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>CHAMPION</p>
                 </motion.div>
               </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Bracket;
