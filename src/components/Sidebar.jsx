import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Trophy, Swords, Medal, BarChart3, LogOut, Info, User, Menu, X, Play, Gamepad2 } from 'lucide-react';
import { useTournament, AVAILABLE_GAMES } from '../context/TournamentContext';

const Sidebar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { logout, user, selectedGame, setSelectedGame } = useTournament();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/register', icon: <Users size={20} />, label: 'Teams' },
    { path: '/bracket', icon: <Trophy size={20} />, label: 'Bracket' },
    { path: '/matches', icon: <Swords size={20} />, label: 'Matches' },
    { path: '/leaderboard', icon: <Medal size={20} />, label: 'Leaderboard' },
    { path: '/stats', icon: <BarChart3 size={20} />, label: 'Stats' },
    { path: '/arcade', icon: <Gamepad2 size={20} />, label: 'Arcade Hub' },
    { path: '/about', icon: <Info size={20} />, label: 'About' },
    { path: '/profile', icon: <User size={20} />, label: 'Profile' }
  ];

  return (
    <>
      <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} color="var(--accent-red)" /> : <Menu size={24} color="var(--accent-blue)" />}
      </button>

      <div className={`sidebar-container ${isOpen ? 'open' : ''}`}>
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h2 className="gaming-font text-glow-purple" style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <Trophy color="var(--accent-blue)" />
          NEXUS
        </h2>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '2px' }}>TOURNAMENT MANAGER</span>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px', paddingLeft: '5px' }}>
          <Gamepad2 size={14} style={{ display: 'inline', marginRight: '5px' }} />
          ACTIVE GAME
        </h3>
        <select 
          className="input-glass"
          value={selectedGame}
          onChange={(e) => setSelectedGame(e.target.value)}
          style={{ width: '100%', cursor: 'pointer', background: 'rgba(0,0,0,0.5)' }}
        >
          {AVAILABLE_GAMES.map(game => (
            <option key={game} value={game} style={{ background: '#0d0d16', color: 'white' }}>{game}</option>
          ))}
        </select>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '8px',
              color: isActive ? 'white' : 'var(--text-muted)',
              background: isActive ? 'linear-gradient(90deg, rgba(157,0,255,0.2), transparent)' : 'transparent',
              borderLeft: isActive ? '3px solid var(--accent-purple)' : '3px solid transparent',
              textDecoration: 'none',
              fontWeight: isActive ? '600' : '400',
              transition: 'all 0.3s ease'
            })}
          >
            <span style={{ color: 'var(--accent-blue)' }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '12px', marginTop: 'auto' }}>
        <p style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>Admin: <span style={{color: 'white'}}>{user?.username}</span></p>
        <button 
          onClick={handleLogout}
          className="btn-outline" 
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--accent-red)', borderColor: 'rgba(255,51,102,0.3)' }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
    </>
  );
};

export default Sidebar;
