/* eslint-disable react-refresh/only-export-components, react-hooks/exhaustive-deps, react-hooks/set-state-in-effect */
import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';

const TournamentContext = createContext();

export const useTournament = () => useContext(TournamentContext);

export const AVAILABLE_GAMES = [
  'All Games',
  'Tic-Tac-Toe',
  'Snake',
  'Memory Match'
];

export const TournamentProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [selectedGame, setSelectedGame] = useState('All Games');

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('esports_users');
    return saved ? JSON.parse(saved) : [{ username: 'admin', password: 'password', email: 'admin@nexus.com' }];
  });

  const [loginHistory, setLoginHistory] = useState(() => {
    const saved = localStorage.getItem('esports_login_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Teams: { id, name, players, status, game }
  const [teams, setTeams] = useState(() => {
    const saved = localStorage.getItem('esports_teams');
    return saved ? JSON.parse(saved) : [];
  });

  const [matches, setMatches] = useState(() => {
    const saved = localStorage.getItem('esports_matches');
    return saved ? JSON.parse(saved) : [];
  });

  const [archiveData, setArchiveData] = useState(() => {
    const saved = localStorage.getItem('esports_archive');
    return saved ? JSON.parse(saved) : [];
  });

  const [lastActiveDate, setLastActiveDate] = useState(() => {
    const saved = localStorage.getItem('esports_last_active_date');
    return saved || new Date().toDateString();
  });

  const [leaderboard, setLeaderboard] = useState([]);

  const updateLeaderboard = () => {
    const stats = {};

    matches.forEach(m => {
      // Register teams dynamically from matches
      if (m.team1.id && m.team1.id !== 'tbd' && !stats[m.team1.id]) stats[m.team1.id] = { ...m.team1, wins: 0, losses: 0, points: 0, matchesPlayed: 0 };
      if (m.team2.id && m.team2.id !== 'tbd' && !stats[m.team2.id]) stats[m.team2.id] = { ...m.team2, wins: 0, losses: 0, points: 0, matchesPlayed: 0 };

      // Prevent Playoffs from altering regular season leaderboard standings
      if (['Qualifier 1', 'Eliminator', 'Qualifier 2', 'Final'].includes(m.round)) return;

      if (m.status === 'completed') {
        if (stats[m.team1.id]) stats[m.team1.id].matchesPlayed += 1;
        if (stats[m.team2.id]) stats[m.team2.id].matchesPlayed += 1;

        if (m.score1 > m.score2) {
          if (stats[m.team1.id]) { stats[m.team1.id].wins += 1; stats[m.team1.id].points += 1; }
          if (stats[m.team2.id]) { stats[m.team2.id].losses += 1; }
        } else if (m.score2 > m.score1) {
          if (stats[m.team2.id]) { stats[m.team2.id].wins += 1; stats[m.team2.id].points += 1; }
          if (stats[m.team1.id]) { stats[m.team1.id].losses += 1; }
        }
      }
    });

    const sorted = Object.values(stats).sort((a, b) => b.points - a.points);
    setLeaderboard(sorted);
  };

  useEffect(() => {
    localStorage.setItem('esports_teams', JSON.stringify(teams));
    updateLeaderboard();
  }, [teams]);

  useEffect(() => {
    localStorage.setItem('esports_matches', JSON.stringify(matches));
    updateLeaderboard();
  }, [matches]);

  useEffect(() => {
    // Automatically generate playoff brackets once the regular season leaderboard is finalized
    AVAILABLE_GAMES.forEach(game => {
      if (game === 'All Games') return;
      const gameMatches = matches.filter(m => m.game === game);
      if (gameMatches.length === 0) return;

      const isLeagueFinished = gameMatches.every(m => m.status === 'completed') && !gameMatches.some(m => ['Qualifier 1', 'Eliminator', 'Qualifier 2', 'Final'].includes(m.round));
      
      if (isLeagueFinished && leaderboard.length > 0) {
          // Trigger bracket generation for this group!
          generatePlayoffs(game);
      }
    });
  }, [leaderboard, matches]); // Rely on leaderboard to ensure points are calculated first

  useEffect(() => {
    localStorage.setItem('esports_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem('esports_login_history', JSON.stringify(loginHistory));
  }, [loginHistory]);

  useEffect(() => {
    localStorage.setItem('esports_archive', JSON.stringify(archiveData));
  }, [archiveData]);

  useEffect(() => {
    localStorage.setItem('esports_last_active_date', lastActiveDate);
  }, [lastActiveDate]);

  useEffect(() => {
    const checkMidnightReset = () => {
      const today = new Date().toDateString();
      if (today !== lastActiveDate) {
        // Run daily wipe and push raw memory into archive
        if (teams.length > 0 || matches.length > 0) {
          const newArchive = {
            id: `archive-${Date.now()}`,
            date: lastActiveDate,
            savedAt: new Date().toISOString(),
            teams: [...teams],
            matches: [...matches]
          };
          setArchiveData(prev => [...prev, newArchive]);
        }
        
        // Wipe local active states
        setTeams([]);
        setMatches([]);
        // Update check date
        setLastActiveDate(today);
      }
    };

    // Initialize check instantly on mount
    checkMidnightReset();

    // Loop check every 60 seconds
    const interval = setInterval(checkMidnightReset, 60000);
    return () => clearInterval(interval);
  }, [lastActiveDate, teams, matches]);

  const login = (username) => {
    setIsAuthenticated(true);
    const existingUser = registeredUsers.find(u => u.username === username);
    setUser(existingUser ? { ...existingUser, role: 'admin' } : { username, role: 'admin' });
    const newHistory = [{ username, timestamp: new Date().toISOString() }, ...loginHistory].slice(0, 50); // Keep last 50
    setLoginHistory(newHistory);
  };

  const registerAccount = (newUser) => {
    if (registeredUsers.some(u => u.username === newUser.username)) {
      return false; 
    }
    setRegisteredUsers([...registeredUsers, newUser]);
    return true; 
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const updateUserProfile = (updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
    
    // Also update in registeredUsers if needed
    setRegisteredUsers(prev => prev.map(u => 
      u.username === user.username ? { ...u, ...updatedData } : u
    ));
  };

  const addTeam = (team) => {
    setTeams(prevTeams => [...prevTeams, team]);
  };

  const generateBracket = (specificGame = null) => {
    const targetGame = specificGame || selectedGame;
    if (targetGame === 'All Games') {
      alert("Please select a specific game to generate its round-robin schedule.");
      return;
    }
    
    const gameTeams = teams.filter(t => t.game === targetGame);
    if (gameTeams.length < 2) {
      alert("Need at least 2 teams registered to generate a schedule.");
      return;
    }

    const newMatches = [];
    
    // IPL Style Round-Robin Generation (every team plays every other team)
    for (let i = 0; i < gameTeams.length; i++) {
       for (let j = i + 1; j < gameTeams.length; j++) {
           newMatches.push({
              id: `match-${Date.now()}-${i}-${j}`,
              round: 1, // Using round 1 flag for universal display formatting
              team1: gameTeams[i],
              team2: gameTeams[j],
              score1: 0,
              score2: 0,
              status: 'upcoming',
              game: targetGame,
              isRematch: false
           });
       }
    }
    
    const remainingMatches = matches.filter(m => !(m.game === targetGame && m.status === 'upcoming'));
    setMatches([...remainingMatches, ...newMatches]);
    // Clear the Waiting Room for this division since they are now locked into matches
    setTeams(teams.filter(t => t.game !== targetGame));
  };



  const updateMatch = (matchId, updates) => {
    let nextMatches = matches.map(m => m.id === matchId ? { ...m, ...updates } : m);
    
    // IPL Bracket Propagation Logic
    if (updates.status === 'completed') {
       const m = nextMatches.find(x => x.id === matchId);

       // Auto-clear tournament data 5 seconds after Final match finishes
       if (m.round === 'Final') {
           setTimeout(() => {
               setTeams(prev => prev.filter(t => t.game !== m.game));
               setMatches(prev => prev.filter(x => x.game !== m.game));
               alert(`The tournament for ${m.game} has concluded! All match and team data has been cleared.`);
           }, 5000);
       }

       const s1 = Number(m.score1);
       const s2 = Number(m.score2);
       const winner = s1 > s2 ? m.team1 : (s2 > s1 ? m.team2 : null);
       const loser = s1 > s2 ? m.team2 : (s2 > s1 ? m.team1 : null);

       // Must have a clear winner for Playoffs
       if (winner && loser) {
         if (m.round === 'Qualifier 1') {
            nextMatches = nextMatches.map(x => {
               if (x.round === 'Final') return { ...x, team1: winner, status: x.team2.id !== 'tbd' ? 'upcoming' : 'pending' };
               if (x.round === 'Qualifier 2') return { ...x, team1: loser, status: x.team2.id !== 'tbd' ? 'upcoming' : 'pending' };
               return x;
            });
         } else if (m.round === 'Eliminator') {
            nextMatches = nextMatches.map(x => {
               if (x.round === 'Qualifier 2') return { ...x, team2: winner, status: x.team1.id !== 'tbd' ? 'upcoming' : 'pending' };
               return x;
            });
         } else if (m.round === 'Qualifier 2') {
            nextMatches = nextMatches.map(x => {
               if (x.round === 'Final') return { ...x, team2: winner, status: x.team1.id !== 'tbd' ? 'upcoming' : 'pending' };
               return x;
            });
         }
       }
    }
    setMatches(nextMatches);
  };

  const generatePlayoffs = (targetGame) => {
    // Synchronous standings calculation to avoid stale leaderboard state
    const stats = {};
    matches.filter(m => m.game === targetGame).forEach(m => {
      if (m.team1.id && m.team1.id !== 'tbd' && !stats[m.team1.id]) stats[m.team1.id] = { ...m.team1, wins: 0, points: 0 };
      if (m.team2.id && m.team2.id !== 'tbd' && !stats[m.team2.id]) stats[m.team2.id] = { ...m.team2, wins: 0, points: 0 };
      if (['Qualifier 1', 'Eliminator', 'Qualifier 2', 'Final'].includes(m.round)) return;
      if (m.status === 'completed') {
        const s1 = Number(m.score1); const s2 = Number(m.score2);
        if (s1 > s2) { stats[m.team1.id].points += 1; }
        else if (s2 > s1) { stats[m.team2.id].points += 1; }
      }
    });

    const divisionTeams = Object.values(stats).sort((a,b) => b.points - a.points);
    if (divisionTeams.length < 2) return;

    // Check for Points Tie
    const pointGroups = {};
    divisionTeams.forEach(t => {
       pointGroups[t.points] = pointGroups[t.points] || [];
       pointGroups[t.points].push(t);
    });

    const tiedGroups = Object.values(pointGroups).filter(group => group.length > 1);
    // If we have teams tied in points, we generate Tie-Breakers first
    if (tiedGroups.length > 0) {
      const newMatches = [];
      tiedGroups.forEach(group => {
         for (let i=0; i<group.length; i++) {
           for (let j=i+1; j<group.length; j++) {
              newMatches.push({
                id: `tiebreaker-${Date.now()}-${i}-${j}`, round: 'Tie-Breaker',
                team1: group[i], team2: group[j], score1: 0, score2: 0, status: 'upcoming', game: targetGame, isRematch: true
              });
           }
         }
      });
      alert('Deadlock detected! Tie-Breaker matches have been generated.');
      setMatches([...matches, ...newMatches]);
      return;
    }

    const top4 = divisionTeams.slice(0, 4);
    if (top4.length < 4) {
       // Just a single final since inadequate teams
       const final = { id: `playoff-final-${Date.now()}`, round: 'Final', team1: top4[0], team2: top4[1], score1: 0, score2: 0, status: 'upcoming', game: targetGame, isRematch: false };
       setMatches([...matches, final]);
       return;
    }

    // Full IPL Playoffs Construction
    const q1 = { id: `playoff-q1-${Date.now()}`, round: 'Qualifier 1', team1: top4[0], team2: top4[1], score1: 0, score2: 0, status: 'upcoming', game: targetGame, isRematch: false };
    const elim = { id: `playoff-elim-${Date.now()}`, round: 'Eliminator', team1: top4[2], team2: top4[3], score1: 0, score2: 0, status: 'upcoming', game: targetGame, isRematch: false };
    const q2 = { id: `playoff-q2-${Date.now()}`, round: 'Qualifier 2', team1: {id: 'tbd', name: 'Loser of Q1'}, team2: {id: 'tbd', name: 'Winner of Eliminator'}, score1: 0, score2: 0, status: 'pending', game: targetGame, isRematch: false };
    const final = { id: `playoff-final-${Date.now()}`, round: 'Final', team1: {id: 'tbd', name: 'Winner of Q1'}, team2: {id: 'tbd', name: 'Winner of Q2'}, score1: 0, score2: 0, status: 'pending', game: targetGame, isRematch: false };

    setMatches([...matches, q1, elim, q2, final]);
  };

  // Filtered views based on selectedGame
  const filteredTeams = useMemo(() => {
    if (selectedGame === 'All Games') return teams;
    return teams.filter(t => t.game === selectedGame);
  }, [teams, selectedGame]);

  const filteredMatches = useMemo(() => {
    if (selectedGame === 'All Games') return matches;
    return matches.filter(m => m.game === selectedGame);
  }, [matches, selectedGame]);

  const filteredLeaderboard = useMemo(() => {
    if (selectedGame === 'All Games') return leaderboard;
    return leaderboard.filter(t => t.game === selectedGame);
  }, [leaderboard, selectedGame]);

  return (
    <TournamentContext.Provider value={{
      isAuthenticated,
      user,
      selectedGame,
      setSelectedGame,
      teams: filteredTeams,
      rawTeams: teams,
      matches: filteredMatches,
      rawMatches: matches,
      leaderboard: filteredLeaderboard,
      registeredUsers,
      loginHistory,
      login,
      logout,
      updateUserProfile,
      registerAccount,
      addTeam,
      generateBracket,
      generatePlayoffs,
      updateMatch
    }}>
      {children}
    </TournamentContext.Provider>
  );
};
