import React, { useState, useEffect } from 'react';
import { useTournament, AVAILABLE_GAMES } from '../context/TournamentContext';
import { motion } from 'framer-motion';
import { User, Mail, Camera, Save, Star, History, Clock } from 'lucide-react';

const Profile = () => {
  const { user, loginHistory, updateUserProfile } = useTournament();
  
  // Local state for edits
  const [profileData, setProfileData] = useState({
    username: user?.username || 'Player One',
    email: user?.email || 'admin@nexus.com',
    bio: user?.bio || 'Ready to dominate the brackets.',
    favoriteGame: user?.favoriteGame || 'All Games',
    avatarUrl: user?.avatarUrl || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400&h=400'
  });
  
  const [isSaved, setIsSaved] = useState(false);

  // Re-sync local state if global user updates (e.g. initial load)
  useEffect(() => {
    if (user) {
      setProfileData(prev => ({ ...prev, ...user }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile(profileData);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="gaming-font text-glow-blue" style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <User size={36} color="var(--accent-blue)" />
          OPERATIVE DOSSIER
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your public persona, preferences, account security, and session logs.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Avatar Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="glass-panel" style={{ padding: '2rem', textAlign: 'center', position: 'relative' }}
          >
            <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto 1.5rem', borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--accent-purple)', boxShadow: '0 0 20px var(--accent-purple)' }}>
              <img src={profileData.avatarUrl} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <label style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s ease', cursor: 'pointer' }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = 0}>
                <Camera size={30} color="white" />
                <input type="file" accept="image/*" capture="user" style={{ display: 'none' }} onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      setProfileData(prev => ({ ...prev, avatarUrl: ev.target.result }));
                      setIsSaved(false);
                    };
                    reader.readAsDataURL(file);
                  }
                }} />
              </label>
            </div>
            <h2 className="gaming-font" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{profileData.username}</h2>
            <div style={{ display: 'inline-block', background: 'rgba(157, 0, 255, 0.2)', color: 'var(--accent-purple)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
              SYSTEM {user?.role ? user.role.toUpperCase() : 'ADMIN'}
            </div>
          </motion.div>

          {/* Sign In History */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="glass-panel" style={{ padding: '1.5rem' }}
          >
             <h3 className="gaming-font" style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)' }}>
               <History size={20} /> SIGN-IN LOGS
             </h3>
             <div style={{ maxHeight: '250px', overflowY: 'auto', paddingRight: '10px' }}>
                {loginHistory && loginHistory.length > 0 ? (
                  loginHistory.filter(h => h.username === user?.username).map((log, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '6px', marginBottom: '8px', borderLeft: '2px solid var(--accent-green)' }}>
                       <Clock size={14} color="var(--accent-green)" />
                       <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{formatTime(log.timestamp)}</span>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No sign-in history available.</p>
                )}
             </div>
          </motion.div>
        </div>

        {/* Details Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
          className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}
        >
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Username</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input type="text" name="username" className="input-glass" value={profileData.username} onChange={handleChange} required style={{ width: '100%', paddingLeft: '40px', background: 'rgba(0,0,0,0.4)' }} />
                </div>
              </div>
              
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Contact Email</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input type="email" name="email" className="input-glass" value={profileData.email} onChange={handleChange} required style={{ width: '100%', paddingLeft: '40px', background: 'rgba(0,0,0,0.4)' }} />
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Favorite Arena</label>
              <div style={{ position: 'relative' }}>
                <Star size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <select name="favoriteGame" className="input-glass" value={profileData.favoriteGame} onChange={handleChange} style={{ width: '100%', paddingLeft: '40px', background: 'rgba(0,0,0,0.4)', cursor: 'pointer' }}>
                  {AVAILABLE_GAMES.map(g => <option key={g} value={g} style={{ background: '#0d0d16' }}>{g}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Operative Bio</label>
              <textarea name="bio" className="input-glass" rows="4" value={profileData.bio} onChange={handleChange} style={{ width: '100%', background: 'rgba(0,0,0,0.4)', resize: 'vertical' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '15px', marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
              {isSaved && (
                <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} style={{ color: 'var(--accent-green)', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  ✓ Profiles parameters synchronized.
                </motion.span>
              )}
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: '0 0 15px var(--accent-purple)' }}
                whileTap={{ scale: 0.95 }}
                type="submit" className="btn-electric" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Save size={18} /> SAVE CHANGES
              </motion.button>
            </div>

          </form>
        </motion.div>
      </div>

    </motion.div>
  );
}

export default Profile;
