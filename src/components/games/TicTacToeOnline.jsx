import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { RefreshCw, Users, ShieldAlert } from 'lucide-react';

const socket = io('http://localhost:3001');

const TicTacToeOnline = ({ matchId, teamName, isHost, onGameOver }) => {
  const [lobby, setLobby] = useState(null);
  const [winner, setWinner] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [mySymbol, setMySymbol] = useState(isHost ? 'X' : 'O');
  
  // For Tournament Match mode
  const isTournamentMode = !!matchId;
  const [connecting, setConnecting] = useState(isTournamentMode);

  // For Arcade (Legacy) Mode
  const [arcadeRoomCode, setArcadeRoomCode] = useState('');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [username, setUsername] = useState(() => teamName || 'Player' + Math.floor(Math.random() * 1000));

  // Connection flow
  useEffect(() => {
    if (isTournamentMode) {
      if (isHost) {
         socket.emit('create_room', { roomCode: matchId, username: teamName });
      } else {
         socket.emit('join_room', { code: matchId, username: teamName });
      }
    }

    socket.on('room_created', (data) => {
      // In tournament mode, we enforce the room code matches matchId
      if (!isTournamentMode || data.code === matchId) {
         setLobby(data.lobby);
         if (!isTournamentMode) setArcadeRoomCode(data.code);
         setConnecting(false);
         setMySymbol('X');
         setErrorMsg('');
      }
    });

    socket.on('game_started', (data) => {
      setLobby(data.lobby);
      setConnecting(false);
      setErrorMsg('');
      if((isTournamentMode && !isHost) || (!isTournamentMode && !arcadeRoomCode)) {
         setMySymbol('O'); 
      }
    });

    socket.on('move_made', (data) => {
      setLobby(data.lobby);
    });

    socket.on('game_over', (data) => {
      setLobby(data.lobby);
      setWinner(data.winner);
      
      if (onGameOver && data.winner) {
          if (isTournamentMode) {
              setTimeout(() => {
                 if (data.winner === 'Draw') onGameOver('draw');
                 else onGameOver(data.winner === 'X'); // Returns true if team1 (host) wins, false if team2 wins
              }, 3000);
          } else {
              // Arcade mode
              if (data.winner === 'Draw') onGameOver(1);
              else onGameOver(3);
          }
      }
    });

    socket.on('game_reset', (data) => {
       setLobby(data.lobby);
       setWinner(null);
    });

    socket.on('player_left', (msg) => {
       setErrorMsg(msg);
       if (!isTournamentMode) {
           setLobby(null);
           setArcadeRoomCode('');
       }
       setWinner(null);
    });

    socket.on('error_msg', (msg) => {
      setErrorMsg(msg);
      if (isTournamentMode && msg === 'Room not found.' && !isHost) {
          setConnecting(true);
      } else {
          setTimeout(() => setErrorMsg(''), 3000);
      }
    });

    return () => {
      socket.off('room_created');
      socket.off('game_started');
      socket.off('move_made');
      socket.off('game_over');
      socket.off('game_reset');
      socket.off('player_left');
      socket.off('error_msg');
    };
  }, [matchId, teamName, isHost, isTournamentMode, arcadeRoomCode]);

  const retryJoin = () => {
     setErrorMsg('');
     socket.emit('join_room', { code: matchId, username: teamName });
  };

  const createArcadeRoom = () => {
    socket.emit('create_room', { username });
  };

  const joinArcadeRoom = () => {
    if (!joinCodeInput) return;
    setArcadeRoomCode(joinCodeInput.toUpperCase());
    socket.emit('join_room', { code: joinCodeInput.toUpperCase(), username });
  };

  const resetGame = () => {
     const codeToReset = isTournamentMode ? matchId : arcadeRoomCode;
     socket.emit('reset_game', { code: codeToReset });
  };

  const makeMove = (index) => {
    if (winner || !lobby || lobby.status !== 'in-progress') return;
    if (lobby.turn !== mySymbol) return; // Not my turn
    if (lobby.board[index] !== null) return; // Spot taken

    const activeCode = isTournamentMode ? matchId : arcadeRoomCode;
    socket.emit('make_move', { code: activeCode, index, playerSymbol: mySymbol });
  };

  if (!isTournamentMode && !lobby) {
     return (
      <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <h3 className="gaming-font text-glow-blue" style={{ fontSize: '2rem', marginBottom: '20px' }}>Multiplayer Lobby</h3>
        <input 
          className="input-glass" 
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Display Name"
          style={{ marginBottom: '20px' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button className="btn-electric" onClick={createArcadeRoom}>Create Private Match</button>
          
          <div style={{ margin: '10px 0', color: 'var(--text-muted)' }}>OR</div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              className="input-glass" 
              value={joinCodeInput}
              onChange={e => setJoinCodeInput(e.target.value)}
              placeholder="Enter 5-Letter Code"
              maxLength={5}
            />
            <button className="btn-outline" onClick={joinArcadeRoom}>Join</button>
          </div>
        </div>
        {errorMsg && (
          <div style={{ marginTop: '15px', color: 'var(--accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
            <ShieldAlert size={16} /> {errorMsg}
          </div>
        )}
      </div>
     );
  }

  if (isTournamentMode && (connecting || !lobby)) {
     return (
       <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center', margin: '0 auto', padding: '2rem' }}>
         <h3 className="gaming-font text-glow-blue" style={{ fontSize: '1.5rem', marginBottom: '20px' }}>CONNECTING TO ARENA...</h3>
         {errorMsg && (
            <div style={{ padding: '10px', background: 'rgba(255,0,0,0.1)', color: 'var(--accent-red)', border: '1px solid var(--accent-red)', borderRadius: '8px', marginBottom: '20px' }}>
               {errorMsg}
            </div>
         )}
         {!isHost && errorMsg === 'Room not found.' && (
            <div>
               <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Waiting for the other team to initialize the match...</p>
               <button className="btn-electric" onClick={retryJoin}>RETRY CONNECTION</button>
            </div>
         )}
         {isHost && (
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Initializing your match...</p>
         )}
       </div>
     );
  }

  const activeCodeDisplay = isTournamentMode ? matchId : arcadeRoomCode;
  const activeNameDisplay = isTournamentMode ? teamName : username;

  return (
    <div style={{ width: '100%', maxWidth: '500px', textAlign: 'center', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', background: 'rgba(0,0,0,0.5)', padding: '15px', borderRadius: '12px' }}>
         <div style={{ textAlign: 'left' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>ROOM CODE</div>
            <h2 className="gaming-font text-glow-purple" style={{ margin: 0, letterSpacing: '2px', fontSize: '1rem' }}>{activeCodeDisplay}</h2>
         </div>
         <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>YOU ARE</div>
            <h2 style={{ margin: 0, color: 'white', textShadow: `0 0 10px ${mySymbol === 'X' ? 'var(--accent-blue)' : 'var(--accent-red)'}` }}>
              {activeNameDisplay} ({mySymbol})
            </h2>
         </div>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-around', color: 'var(--text-muted)' }}>
        {lobby.players.map(p => (
           <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: p.symbol === lobby.turn ? 'white' : 'var(--text-muted)' }}>
              <Users size={16} /> {p.username} ({p.symbol})
           </div>
        ))}
      </div>

      {lobby.status === 'waiting' && (
        <div className="animate-pulse-glow" style={{ padding: '20px', background: 'rgba(0, 208, 255, 0.1)', borderRadius: '8px', marginBottom: '20px', color: 'var(--accent-blue)' }}>
           Waiting for OPPONENT to join match...
        </div>
      )}

      {lobby.status !== 'waiting' && (
         <div style={{ marginBottom: '20px' }}>
            <h3 className="gaming-font" style={{ color: lobby.turn === mySymbol ? 'var(--accent-green)' : 'var(--accent-red)' }}>
               {winner ? (winner === 'Draw' ? "IT'S A DRAW!" : `${winner} WINS!`) : (lobby.turn === mySymbol ? 'YOUR TURN' : "OPPONENT'S TURN")}
            </h3>
         </div>
      )}

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '10px', 
        background: 'var(--glass-border)', 
        padding: '10px', 
        borderRadius: '12px' 
      }}>
        {lobby.board.map((cell, idx) => (
          <div 
            key={idx}
            onClick={() => makeMove(idx)}
            style={{
              aspectRatio: '1/1',
              background: 'rgba(13, 13, 22, 0.9)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4rem',
              fontWeight: 'bold',
              cursor: lobby.turn === mySymbol && !cell && !winner ? 'pointer' : 'default',
              fontFamily: 'Rajdhani',
              color: cell === 'X' ? 'var(--accent-blue)' : (cell === 'O' ? 'var(--accent-red)' : 'transparent'),
              textShadow: cell === 'X' ? '0 0 20px var(--accent-blue)' : '0 0 20px var(--accent-red)',
              transition: 'all 0.3s ease',
              boxShadow: lobby.turn === mySymbol && !cell && !winner ? 'inset 0 0 10px rgba(255,255,255,0.05)' : 'none'
            }}
          >
            {cell}
          </div>
        ))}
      </div>

      {winner && (
         <div style={{ marginTop: '20px' }}>
            {isTournamentMode ? (
               <div style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>
                  Match Concluded. Reporting scores to bracket...
               </div>
            ) : (
               <button className="btn-electric" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100%' }} onClick={resetGame}>
                  <RefreshCw size={20} /> Play Again
               </button>
            )}
         </div>
      )}
    </div>
  );
};

export default TicTacToeOnline;
