import React, { useState } from 'react';
import { useTournament } from '../context/TournamentContext';
import { Users, Swords, Trophy, Activity, Play, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const STREAMS = [
  { id: 'riotgames', title: 'League of Legends Championship', game: 'League of Legends', viewers: '124K' },
  { id: 'esl_csgo', title: 'ESL Pro League', game: 'CS:GO', viewers: '85K' },
  { id: 'valorant', title: 'VCT Masters', game: 'Valorant', viewers: '92K' }
];

const StatCard = ({ title, value, icon, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass-panel" 
    style={{ 
      padding: '2rem', 
      display: 'flex', 
      alignItems: 'center', 
      gap: '1.5rem',
      position: 'relative',
      overflow: 'hidden'
    }}
  >
    <div style={{
      position: 'absolute', right: '-10%', top: '-20%',
      width: '100px', height: '100px',
      background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      opacity: 0.2, zIndex: 0
    }} />
    <div style={{ background: `rgba(255,255,255,0.05)`, padding: '16px', borderRadius: '12px', zIndex: 1, boxShadow: `0 0 15px ${color}` }}>
      {icon}
    </div>
    <div style={{ zIndex: 1 }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '5px', fontWeight: '500' }}>{title}</p>
      <h2 style={{ fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>{value}</h2>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const { matches } = useTournament();
  const [activeStream, setActiveStream] = useState(STREAMS[0]);

  const activeMatches = matches.filter(m => m.status === 'live').length;
  const completedMatches = matches.filter(m => m.status === 'completed').length;
  const uniqueTeamsCount = new Set(matches.flatMap(m => [m.team1.id, m.team2.id])).size;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="gaming-font text-glow-purple" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
            GLOBAL LIVE STREAMS
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Watch the highest level of competitive play across our network.</p>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <StatCard 
          title="ACTIVE TEAMS" 
          value={uniqueTeamsCount} 
          icon={<Users size={32} color="var(--accent-blue)" />} 
          color="var(--accent-blue-glow)"
          delay={0.1}
        />
        <StatCard 
          title="TOTAL MATCHES" 
          value={matches.length} 
          icon={<Swords size={32} color="var(--accent-purple)" />} 
          color="var(--accent-purple-glow)"
          delay={0.2}
        />
        <StatCard 
          title="LIVE MATCHES" 
          value={activeMatches} 
          icon={<Activity size={32} color="var(--accent-red)" />} 
          color="rgba(255, 51, 102, 0.5)"
          delay={0.3}
        />
        <StatCard 
          title="COMPLETED" 
          value={completedMatches} 
          icon={<Trophy size={32} color="var(--accent-green)" />} 
          color="rgba(0, 255, 136, 0.5)"
          delay={0.4}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', flex: 1, minHeight: '600px' }}>
        {/* Main Player */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ flex: 1, background: '#000', position: 'relative', minHeight: '400px' }}>
             <iframe
                src={`https://player.twitch.tv/?channel=${activeStream.id}&parent=${window.location.hostname}`}
                height="100%"
                width="100%"
                allowFullScreen={true}
                scrolling="no"
                style={{ border: 'none', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                title="Twitch Player"
              ></iframe>
          </div>
          <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.4)', borderTop: '1px solid var(--glass-border)' }}>
            <div>
              <h2 className="gaming-font text-glow-blue" style={{ fontSize: '1.8rem', margin: 0 }}>{activeStream.title}</h2>
              <p style={{ color: 'var(--accent-purple)', fontWeight: 'bold', margin: '5px 0 0 0' }}>{activeStream.game}</p>
            </div>
            <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={18} color="var(--accent-red)" />
              {activeStream.viewers} Watching
            </div>
          </div>
        </div>

        {/* Channels Sidebar */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h3 className="gaming-font" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
            <TrendingUp size={20} color="var(--accent-blue)" />
            TOP CHANNELS
          </h3>
          
          <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '15px', paddingRight: '5px' }}>
            {STREAMS.map(stream => (
              <div 
                key={stream.id}
                className={`glass-panel-interactive hover-bg`}
                style={{ 
                  padding: '15px', cursor: 'pointer',
                  borderLeft: activeStream.id === stream.id ? '3px solid var(--accent-red)' : '3px solid transparent',
                  background: activeStream.id === stream.id ? 'rgba(255,51,102,0.1)' : 'rgba(255,255,255,0.02)'
                }}
                onClick={() => setActiveStream(stream)}
              >
                <h4 style={{ color: 'white', margin: '0 0 5px 0', fontSize: '1rem' }}>{stream.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--accent-purple)' }}>{stream.game}</span>
                  <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                     <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-red)', boxShadow: '0 0 5px var(--accent-red)' }} />
                     {stream.viewers}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '15px', background: 'rgba(0,0,0,0.5)', borderRadius: '8px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>Streams are powered by public broadcasting networks.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
