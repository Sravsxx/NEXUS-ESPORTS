import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TournamentProvider, useTournament } from './context/TournamentContext';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import Bracket from './pages/Bracket';
import Matches from './pages/Matches';
import Leaderboard from './pages/Leaderboard';
import Stats from './pages/Stats';
import About from './pages/About';
import Profile from './pages/Profile';
import Arcade from './pages/Arcade';
import TournamentGame from './pages/TournamentGame';

// Components
import Sidebar from './components/Sidebar';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useTournament();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/register" element={<ProtectedRoute><Registration /></ProtectedRoute>} />
      <Route path="/bracket" element={<ProtectedRoute><Bracket /></ProtectedRoute>} />
      <Route path="/matches" element={<ProtectedRoute><Matches /></ProtectedRoute>} />
      <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
      <Route path="/stats" element={<ProtectedRoute><Stats /></ProtectedRoute>} />
      <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/arcade" element={<Arcade />} />
      <Route path="/play/:matchId" element={<ProtectedRoute><TournamentGame /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <TournamentProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TournamentProvider>
  );
}

export default App;
