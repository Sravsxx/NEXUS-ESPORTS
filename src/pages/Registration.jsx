import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTournament, AVAILABLE_GAMES } from '../context/TournamentContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldPlus, Trash2, Users, Network, PlusCircle, CheckCircle, UserPlus, KeyRound } from 'lucide-react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001');

const Registration = () => {
  const navigate = useNavigate();
  const { rawTeams, addTeam, setSelectedGame, generateBracket } = useTournament();
  
  const [mode, setMode] = useState('team'); // 'organizer' or 'team'
  const [teamGame, setTeamGame] = useState(AVAILABLE_GAMES[1]); // default division
  
  // Organizer Mode State
  const [tournamentCode, setTournamentCode] = useState('');
  
  // Team Mode State
  const [joinCode, setJoinCode] = useState('');
  const [teamName, setTeamName] = useState('');
  const [player, setPlayer] = useState('');
  const [players, setPlayers] = useState([]);
  
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Listen for Organizer events
    socket.on('tournament_created', (data) => {
      setTournamentCode(data.code);
      setSuccessMsg(`Tournament Room Created: ${data.code}`);
      setTimeout(() => setSuccessMsg(''), 3000);
    });

    socket.on('team_registered', (data) => {
      // The backend returns a newTeam object
      addTeam(data.team);
      setSuccessMsg(`${data.team.name} joined your tournament!`);
      setTimeout(() => setSuccessMsg(''), 3000);
    });

    // Listen for Team events
    socket.on('registration_success', (data) => {
      // Team added via this socket client
      setSuccessMsg(`Successfully joined tournament as ${data.team.name}!`);
      setTeamName('');
      setPlayers([]);
      setJoinCode('');
      setTimeout(() => setSuccessMsg(''), 3000);
    });

    socket.on('error_msg', (msg) => {
      setErrorMsg(msg);
      setTimeout(() => setErrorMsg(''), 3000);
    });

    return () => {
       socket.off('tournament_created');
       socket.off('team_registered');
       socket.off('registration_success');
       socket.off('error_msg');
    };
  }, [addTeam]);

  // --- Handlers ---
  const handleCreateTournament = () => {
      socket.emit('create_tournament', { game: teamGame });
  };

  const handleAddPlayer = (e) => {
    e.preventDefault();
    if(player.trim() && players.length < 5) {
      setPlayers([...players, player]);
      setPlayer('');
    }
  };

  const handleRemovePlayer = (index) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const handleJoinTournament = (e) => {
    e.preventDefault();
    if (!joinCode.trim()) {
      setErrorMsg("Please enter a valid tournament code.");
      return;
    }
    if (!teamName.trim() || players.length === 0) {
      setErrorMsg("Please enter a valid team name and add at least one player.");
      return;
    }

    socket.emit('join_tournament', { 
       code: joinCode.toUpperCase(), 
       teamName, 
       players 
    });
  };

  const currentDivisionTeams = rawTeams.filter(t => t.game === teamGame);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="gaming-font text-glow-blue" style={{ fontSize: '2.5rem' }}>TOURNAMENT REGISTRATION</h1>
        <p style={{ color: 'var(--text-muted)' }}>Generate a lobby code as an Organizer, or join using a code as a Team.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 1.5fr', gap: '2rem' }}>
        
        {/* Registration Panel */}
        <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          
          <AnimatePresence>
            {successMsg && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                style={{ 
                  background: 'rgba(0, 255, 128, 0.1)', border: '1px solid var(--accent-green)', 
                  color: 'var(--accent-green)', padding: '10px', borderRadius: '8px', 
                  marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' 
                }}
              >
                <CheckCircle size={20} />
                {successMsg}
              </motion.div>
            )}
            {errorMsg && (
               <motion.div 
                 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                 style={{ 
                   background: 'rgba(255, 0, 0, 0.1)', border: '1px solid var(--accent-red)', 
                   color: 'var(--accent-red)', padding: '10px', borderRadius: '8px', 
                   marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' 
                 }}
               >
                 {errorMsg}
               </motion.div>
             )}
          </AnimatePresence>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '2rem' }}>
             <button 
                className={mode === 'organizer' ? "btn-electric" : "btn-outline"} 
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                onClick={() => setMode('organizer')}
             >
                <ShieldPlus size={18}/> INITIALIZE LOBBY
             </button>
             <button 
                className={mode === 'team' ? "btn-electric" : "btn-outline"} 
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                onClick={() => setMode('team')}
             >
                <UserPlus size={18}/> JOIN WITH CODE
             </button>
          </div>

          {mode === 'organizer' ? (
             !tournamentCode ? (
                <div>
                   <h2 className="gaming-font text-glow-blue" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                     <ShieldPlus /> HOST TOURNAMENT
                   </h2>
                   <div className="form-group">
                     <label>RESTRICT DIVISION TO GAME</label>
                     <select 
                       className="input-glass"
                       value={teamGame}
                       onChange={(e) => setTeamGame(e.target.value)}
                       style={{ cursor: 'pointer', background: 'rgba(0,0,0,0.5)' }}
                     >
                       {AVAILABLE_GAMES.filter(g => g !== 'All Games').map(game => (
                         <option key={game} value={game} style={{ background: '#0d0d16', color: 'white' }}>{game}</option>
                       ))}
                     </select>
                   </div>

                   <button onClick={handleCreateTournament} className="btn-electric" style={{ width: '100%', padding: '1.2rem', marginTop: '1rem' }}>
                      <KeyRound size={20} style={{ display: 'inline', marginRight: '10px' }}/> GENERATE TOURNAMENT CODE
                   </button>
                </div>
             ) : (
                <div className="glass-panel" style={{ textAlign: 'center', borderColor: 'var(--accent-blue)', background: 'rgba(0, 208, 255, 0.1)', marginBottom: '2rem' }}>
                   <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>SHARE THIS LOBBY CODE</h3>
                   <h1 className="gaming-font text-glow-blue" style={{ fontSize: '3rem', margin: '10px 0', letterSpacing: '4px' }}>{tournamentCode}</h1>
                   <p style={{ fontSize: '0.9rem', color: 'var(--accent-blue)' }}>Lobby active for {teamGame}</p>
                </div>
             )
          ) : (
             <div>
                <h2 className="gaming-font text-glow-purple" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <UserPlus /> ENROLL SQUAD
                </h2>

                <form onSubmit={(e) => { e.preventDefault(); handleJoinTournament(e); }}>
                   <div className="form-group">
                     <label>TOURNAMENT CODE</label>
                     <input 
                       type="text" 
                       className="input-glass" 
                       placeholder="e.g. TRN-ABCD" 
                       value={joinCode}
                       onChange={(e) => setJoinCode(e.target.value)}
                       required
                     />
                     <small style={{ color: 'var(--text-muted)' }}>Get this code from the Tournament Organizer.</small>
                   </div>
                   
                   <div className="form-group" style={{ marginTop: '1rem' }}>
                     <label>TEAM NAME</label>
                     <input 
                       type="text" 
                       className="input-glass" 
                       placeholder="Enter Team Name" 
                       value={teamName}
                       onChange={(e) => setTeamName(e.target.value)}
                       required
                     />
                   </div>

                   <div className="form-group">
                     <label>ADD OPERATIVE (PLAYER)</label>
                     <div style={{ display: 'flex', gap: '10px' }}>
                       <input 
                         type="text" 
                         className="input-glass" 
                         placeholder="Player Tag" 
                         value={player}
                         onChange={(e) => setPlayer(e.target.value)}
                         onKeyPress={(e) => {
                            if(e.key === 'Enter') {
                               e.preventDefault();
                               handleAddPlayer(e);
                            }
                         }}
                       />
                       <button type="button" onClick={handleAddPlayer} className="btn-outline" style={{ borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                         <PlusCircle size={18} /> ADD
                       </button>
                     </div>
                   </div>

                   {/* Roster List */}
                   <div style={{ marginBottom: '2rem', minHeight: '100px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '1rem', border: '1px solid var(--glass-border)' }}>
                     <h4 style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.8rem' }}>CURRENT ROSTER</h4>
                     {players.length === 0 ? <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>No agents recruited yet.</p> : null}
                     {players.map((p, i) => (
                       <motion.div 
                         initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                         key={i} 
                         style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '10px 15px', borderRadius: '6px', marginBottom: '8px', borderLeft: '3px solid var(--accent-blue)' }}
                       >
                         <span style={{ fontWeight: '500' }}>{p}</span>
                         <Trash2 size={16} color="var(--accent-red)" style={{ cursor: 'pointer' }} onClick={() => handleRemovePlayer(i)} />
                       </motion.div>
                     ))}
                   </div>

                   <button type="submit" className="btn-electric" style={{ width: '100%' }} disabled={players.length === 0 || !teamName.trim() || !joinCode.trim()}>
                     JOIN TOURNAMENT
                   </button>
                </form>
             </div>
          )}

        </div>

        {/* Registered Teams Grid */}
        <div>
          <h2 className="gaming-font text-glow-purple" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Network color="var(--accent-purple)" /> DIVISION ROSTER
          </h2>
          
          {currentDivisionTeams.length === 0 ? (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Users size={48} opacity={0.5} style={{ display: 'block', margin: '0 auto 1rem' }} />
              <p>No squads detected in {teamGame} division. Generate and share a code to enlist teams.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {currentDivisionTeams.map((team, index) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}
                    key={team.id} 
                    className="glass-panel-interactive" 
                    style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}
                  >
                    <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--accent-purple)', color: 'white', padding: '5px 15px', fontSize: '0.8rem', fontWeight: 'bold', borderBottomLeftRadius: '12px' }}>
                      {team.game}
                    </div>
                    <h3 className="gaming-font" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent-blue)', textShadow: '0 0 10px rgba(0,208,255,0.3)' }}>{team.name}</h3>
                    
                    <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>OPERATIVES ({team.players.length})</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {team.players.map((p, i) => (
                          <span key={i} style={{ background: 'rgba(255,255,255,0.1)', padding: '3px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>{p}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {currentDivisionTeams.length >= 2 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring' }}
                  style={{ textAlign: 'center', marginTop: '2rem' }}
                >
                  <button 
                    onClick={() => {
                      setSelectedGame(teamGame);
                      generateBracket(teamGame);
                      navigate('/matches');
                    }}
                    className="btn-electric" 
                    style={{ width: '100%', padding: '1.5rem', fontSize: '1.5rem', boxShadow: '0 0 30px var(--accent-purple-glow)' }}
                  >
                    GENERATE MATCH SCHEDULE
                  </button>
                  <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Create an official Round-Robin schedule for the current division!</p>
                </motion.div>
              )}
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
};

export default Registration;
