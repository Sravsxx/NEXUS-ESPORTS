import React from 'react';
import { useTournament } from '../context/TournamentContext';
import { motion } from 'framer-motion';
import { Medal, Shield, Crown } from 'lucide-react';

const Leaderboard = () => {
  const { leaderboard, selectedGame } = useTournament();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 className="gaming-font text-glow-blue" style={{ fontSize: '3rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
          <Crown color="var(--accent-purple)" size={40} />
          GLOBAL RANKINGS
          {selectedGame !== 'All Games' && (
            <span style={{ fontSize: '1rem', background: 'var(--accent-purple)', padding: '5px 12px', borderRadius: '20px', color: 'white', verticalAlign: 'middle' }}>
              {selectedGame}
            </span>
          )}
          <Crown color="var(--accent-purple)" size={40} />
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Real-time systemic evaluation of operative performance.</p>
      </header>

      {leaderboard.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Medal size={48} opacity={0.5} style={{ margin: '0 auto 1rem', display: 'block' }} />
          <p>No ranking data available. Complete matches to populate standings.</p>
        </div>
      ) : (
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(0, 208, 255, 0.1)', borderBottom: '2px solid var(--accent-blue)' }}>
                <th style={{ padding: '1.5rem', width: '80px', textAlign: 'center', color: 'var(--accent-blue)' }}>RANK</th>
                <th style={{ padding: '1.5rem', color: 'var(--text-main)', letterSpacing: '2px' }} className="gaming-font">SQUADRON</th>
                <th style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>WINS</th>
                <th style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>LOSSES</th>
                <th style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--accent-purple)' }} className="gaming-font text-glow-purple">TOTAL POINTS</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((team, index) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={team.id} 
                  style={{ 
                    borderBottom: '1px solid var(--glass-border)',
                    background: index === 0 ? 'rgba(255, 215, 0, 0.05)' : index === 1 ? 'rgba(192, 192, 192, 0.05)' : index === 2 ? 'rgba(205, 127, 50, 0.05)' : 'transparent',
                    transition: 'all 0.3s ease'
                  }}
                  className="glass-panel-interactive hover-bg"
                >
                  <td style={{ padding: '1.5rem', textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : 'var(--text-muted)' }}>
                    #{index + 1}
                  </td>
                  <td style={{ padding: '1.5rem', fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                      <Shield size={20} color={index === 0 ? '#ffd700' : 'var(--accent-blue)'} />
                    </div>
                    {team.name}
                  </td>
                  <td style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--accent-green)', fontWeight: 'bold' }}>{team.wins}</td>
                  <td style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--accent-red)', fontWeight: 'bold' }}>{team.losses}</td>
                  <td style={{ padding: '1.5rem', textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-purple)', textShadow: '0 0 10px rgba(157,0,255,0.5)' }}>
                    {team.points}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};

export default Leaderboard;
