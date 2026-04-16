import React from 'react';
import { useTournament } from '../context/TournamentContext';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';

const Stats = () => {
  const { leaderboard, selectedGame } = useTournament();

  const winLossData = leaderboard.slice(0, 5).map(team => ({
    name: team.name,
    Wins: team.wins,
    Losses: team.losses,
    Points: team.points
  }));


  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="gaming-font text-glow-blue" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          ANALYTICS ENGINE
          {selectedGame !== 'All Games' && (
            <span style={{ fontSize: '1rem', background: 'var(--accent-purple)', padding: '5px 12px', borderRadius: '20px', color: 'white', textShadow: 'none' }}>
              {selectedGame}
            </span>
          )}
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Deep data visualization and performance metrics.</p>
      </header>

      {leaderboard.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>Insufficient data to generate analytics. Complete matches first.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '2rem' }}>
          
          <motion.div 
            className="glass-panel" 
            style={{ padding: '2rem', height: '400px' }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="gaming-font" style={{ marginBottom: '1.5rem', color: 'var(--accent-blue)' }}>TOP 5 SQUADRONS (W/L)</h3>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={winLossData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(13, 13, 22, 0.9)', border: '1px solid var(--accent-purple)', borderRadius: '8px', color: 'white' }}
                />
                <Legend wrapperStyle={{ color: 'white' }} />
                <Bar dataKey="Wins" fill="var(--accent-blue)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Losses" fill="var(--accent-red)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div 
            className="glass-panel" 
            style={{ padding: '2rem', height: '400px' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="gaming-font" style={{ marginBottom: '1.5rem', color: 'var(--accent-purple)' }}>SQUADRON POWER RANKING (POINTS)</h3>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={winLossData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(13, 13, 22, 0.9)', border: '1px solid var(--accent-purple)', borderRadius: '8px', color: 'white' }}
                />
                <Legend />
                <Line type="monotone" dataKey="Points" stroke="var(--accent-purple)" strokeWidth={3} dot={{ r: 6, fill: 'var(--accent-blue)' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

        </div>
      )}
    </motion.div>
  );
};

export default Stats;
