import React from 'react';
import { useTournament } from '../context/TournamentContext';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, CircleDot, Gamepad2, ArrowRight, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Matches = () => {
  const { matches, updateMatch, selectedGame, generatePlayoffs } = useTournament();
  const navigate = useNavigate();

  const handleStatusChange = (id, status) => {
    updateMatch(id, { status });
  };

  const isLeagueFinished = selectedGame !== 'All Games' && matches.length > 0 && matches.every(m => m.status === 'completed') && !matches.some(m => ['Qualifier 1', 'Eliminator', 'Final'].includes(m.round));


  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="gaming-font text-glow-purple" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          MATCHES & SCORES
          {selectedGame !== 'All Games' && (
            <span style={{ fontSize: '1rem', background: 'var(--accent-purple)', padding: '5px 12px', borderRadius: '20px', color: 'white' }}>
              {selectedGame}
            </span>
          )}
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage match results and update scores.</p>
      </header>

      {matches.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>No active matches. Generate the bracket first.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '2rem' }}>
          {/* Matches List */}
          {matches.map((match, index) => (
            <motion.div 
              key={match.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 100, damping: 10 }}
              whileHover={{ scale: 1.02, y: -5, boxShadow: match.status === 'live' ? '0 0 30px rgba(255, 51, 102, 0.4)' : '0 10px 30px rgba(0,0,0,0.5)' }}
              className="glass-panel" 
              style={{
                position: 'relative', overflow: 'hidden', padding: '1.5rem',
                border: match.status === 'live' ? '1px solid var(--accent-red)' : match.status === 'completed' ? '1px solid var(--accent-green)' : '1px solid var(--glass-border)',
                boxShadow: match.status === 'live' ? '0 0 20px rgba(255, 51, 102, 0.2)' : 'none'
              }}
            >
              {match.isRematch && (
                <div style={{ position: 'absolute', top: 0, left: 0, background: 'var(--accent-purple)', color: 'white', padding: '5px 15px', borderBottomRightRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 0 15px var(--accent-purple)' }}>
                   REMATCH TIEBREAKER
                </div>
              )}
              {['Qualifier 1', 'Qualifier 2', 'Eliminator', 'Final'].includes(match.round) && (
                <div style={{ position: 'absolute', top: 0, left: 0, background: match.round === 'Final' ? '#ffd700' : (match.round === 'Eliminator' ? 'var(--accent-red)' : 'var(--accent-blue)'), color: '#000', padding: '5px 15px', borderBottomRightRadius: '12px', fontSize: '0.9rem', fontWeight: 'bold', boxShadow: '0 0 15px currentColor' }}>
                   {match.round.toUpperCase()}
                </div>
              )}
              {match.status === 'live' && (
                <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--accent-red)', color: 'white', padding: '5px 15px', borderBottomLeftRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  <CircleDot size={12} style={{ display: 'inline', marginRight: '5px' }} className="animate-pulse-glow" /> LIVE
                </div>
              )}
              {match.status === 'completed' && (
                <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--accent-green)', color: '#000', padding: '5px 15px', borderBottomLeftRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  <CheckCircle2 size={12} style={{ display: 'inline', marginRight: '5px' }} /> COMPLETED
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', marginTop: '1rem' }}>
                {/* Team 1 Area */}
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <h3 className="gaming-font" style={{ fontSize: '1.2rem', marginBottom: '0.5rem', textShadow: '0 0 10px rgba(255,255,255,0.2)' }}>{match.team1.name}</h3>
                  <div 
                    className="gaming-font"
                    style={{ display: 'inline-block', width: '80px', padding: '10px 0', fontSize: '2.5rem', textAlign: 'center', background: 'rgba(0,0,0,0.5)', borderRadius: '12px', color: 'var(--accent-blue)', textShadow: '0 0 15px var(--accent-blue)' }}
                  >
                    {match.score1}
                  </div>
                </div>

                {/* VS */}
                <div style={{ padding: '0 1rem', color: 'var(--accent-purple)', fontWeight: 'bold' }}>
                  <span className="gaming-font" style={{ fontSize: '1.5rem' }}>VS</span>
                </div>

                {/* Team 2 Area */}
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <h3 className="gaming-font" style={{ fontSize: '1.2rem', marginBottom: '0.5rem', textShadow: '0 0 10px rgba(255,255,255,0.2)' }}>{match.team2.name}</h3>
                  <div 
                    className="gaming-font"
                    style={{ display: 'inline-block', width: '80px', padding: '10px 0', fontSize: '2.5rem', textAlign: 'center', background: 'rgba(0,0,0,0.5)', borderRadius: '12px', color: 'var(--accent-red)', textShadow: '0 0 15px var(--accent-red)' }}
                  >
                    {match.score2}
                  </div>
                </div>
              </div>

              {/* Status Controls */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline" 
                  style={{ flex: 1, borderColor: match.status === 'upcoming' ? 'var(--accent-blue)' : 'var(--glass-border)', color: match.status === 'upcoming' ? 'var(--accent-blue)' : 'var(--text-muted)' }}
                  onClick={() => handleStatusChange(match.id, 'upcoming')}
                  disabled={match.status === 'upcoming'}
                >
                  UPCOMING
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline" 
                  style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px', borderColor: match.status === 'live' ? 'var(--accent-red)' : 'var(--glass-border)', color: match.status === 'live' ? 'var(--accent-red)' : 'var(--text-muted)' }}
                  onClick={() => handleStatusChange(match.id, 'live')}
                  disabled={match.status === 'live' || match.status === 'completed'}
                >
                  <Play size={16} /> LIVE
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline" 
                  style={{ flex: 1, borderColor: match.status === 'completed' ? 'var(--accent-green)' : 'var(--glass-border)', color: match.status === 'completed' ? 'var(--accent-green)' : 'var(--text-muted)' }}
                  onClick={() => handleStatusChange(match.id, 'completed')}
                  disabled={match.status === 'completed' || match.team1.id === 'tbd' || match.team2.id === 'tbd'}
                >
                  COMPLETE
                </motion.button>
              </div>

              {match.status !== 'completed' && match.team1.id !== 'tbd' && match.team2.id !== 'tbd' && (
                 <div style={{ marginTop: '1rem' }}>
                    <button 
                       className="btn-electric" 
                       style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px' }}
                       onClick={() => navigate(`/play/${match.id}`)}
                    >
                       <Gamepad2 size={18} /> Play Live Match <ArrowRight size={18} />
                    </button>
                 </div>
              )}

            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default Matches;
