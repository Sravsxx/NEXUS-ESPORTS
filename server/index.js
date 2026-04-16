const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // In production this should be locked down to your React frontend's URL
    methods: ["GET", "POST"]
  }
});

// Store active lobbies and their state
const lobbies = {};
const tournament_lobbies = {};

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Create a new private match
  socket.on('create_room', (data) => {
    // Generate a random 5-character string or use provided code
    const code = data.roomCode || Math.random().toString(36).substring(2, 7).toUpperCase();
    lobbies[code] = {
      players: [{ id: socket.id, username: data.username, symbol: 'X' }],
      turn: 'X',
      board: Array(9).fill(null),
      status: 'waiting' // waiting, in-progress, finished
    };
    socket.join(code);
    socket.emit('room_created', { code, lobby: lobbies[code] });
    console.log(`Room ${code} created by ${socket.id}`);
  });

  // Join existing match
  socket.on('join_room', (data) => {
    const { code, username } = data;
    const lobby = lobbies[code];

    if (!lobby) {
      socket.emit('error_msg', 'Room not found.');
      return;
    }

    if (lobby.players.length >= 2) {
      socket.emit('error_msg', 'Room is already full.');
      return;
    }

    lobby.players.push({ id: socket.id, username: username, symbol: 'O' });
    lobby.status = 'in-progress';
    socket.join(code);
    
    // Notify both players that game has started
    io.to(code).emit('game_started', { lobby });
    console.log(`User ${socket.id} joined room ${code}`);
  });

  // Handle a move in Tic-Tac-Toe
  socket.on('make_move', (data) => {
    const { code, index, playerSymbol } = data;
    const lobby = lobbies[code];
    if (!lobby || lobby.status !== 'in-progress') return;

    // Check if it's correct player's turn and valid move
    if (lobby.turn === playerSymbol && lobby.board[index] === null) {
      lobby.board[index] = playerSymbol;
      
      // Check win or draw
      const winner = checkWinner(lobby.board);
      if (winner) {
        lobby.status = 'finished';
        io.to(code).emit('game_over', { winner, lobby });
      } else if (!lobby.board.includes(null)) {
         lobby.status = 'finished';
         io.to(code).emit('game_over', { winner: 'Draw', lobby });
      } else {
         // Next turn
         lobby.turn = lobby.turn === 'X' ? 'O' : 'X';
         io.to(code).emit('move_made', { lobby });
      }
    }
  });

  // TOURNAMENT REGISTRATION SYSTEM
  socket.on('create_tournament', (data) => {
     const code = 'TRN-' + Math.random().toString(36).substring(2, 6).toUpperCase();
     tournament_lobbies[code] = {
        adminId: socket.id,
        game: data.game,
        teams: []
     };
     socket.join(code);
     socket.emit('tournament_created', { code });
     console.log(`Tournament ${code} created for ${data.game}`);
  });

  socket.on('join_tournament', (data) => {
     const { code, teamName, players } = data;
     const lobby = tournament_lobbies[code];

     if(!lobby) {
        socket.emit('error_msg', 'Tournament Lobby not found.');
        return;
     }

     const newTeam = {
        id: `team-${Date.now()}`,
        name: teamName,
        players: players,
        status: 'active',
        game: lobby.game
     };
     
     lobby.teams.push(newTeam);
     
     // Notify admin that a team joined
     io.to(lobby.adminId).emit('team_registered', { team: newTeam });
     socket.emit('registration_success', { team: newTeam });
  });

  // Handle reset game
  socket.on('reset_game', (data) => {
     const { code } = data;
     const lobby = lobbies[code];
     if(lobby) {
         lobby.board = Array(9).fill(null);
         lobby.turn = 'X';
         lobby.status = 'in-progress';
         io.to(code).emit('game_reset', { lobby });
     }
  });

  socket.on('disconnect', () => {
    // Basic cleanup: Find which room user was in and notify other player
    for (const code in lobbies) {
      const lobby = lobbies[code];
      const playerIndex = lobby.players.findIndex(p => p.id === socket.id);
      if(playerIndex !== -1) {
         lobby.players.splice(playerIndex, 1);
         if(lobby.players.length === 0) {
             delete lobbies[code];
             console.log(`Room ${code} deleted (empty)`);
         } else {
             io.to(code).emit('player_left', "Opponent disconnected.");
             lobby.status = 'waiting';
         }
      }
    }
    console.log(`User disconnected: ${socket.id}`);
  });
});

const checkWinner = (squares) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Websocket Server is running on http://localhost:${PORT}`);
});
