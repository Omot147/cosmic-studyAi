import React, { useState, useEffect } from 'react';
import AuthScreen from './components/Auth/AuthScreen';
import Dashboard from './components/Dashboard/Dashboard';
import QuizPlayer from './components/Quiz/QuizPlayer';
import QuizResults from './components/Quiz/QuizResults';
import { Sparkles, GraduationCap } from 'lucide-react';

export default function App() {
  const [view, setView] = useState('AUTH'); // AUTH, DASHBOARD, QUIZ_PLAY, QUIZ_RESULTS
  const [user, setUser] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizResults, setQuizResults] = useState(null);

  // Sync user session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('aethermind_session_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
        setView('DASHBOARD');
      } catch (e) {
        localStorage.removeItem('aethermind_session_user');
      }
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('aethermind_session_user', JSON.stringify(userData));
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aethermind_session_user');
    setView('AUTH');
  };

  const handleLaunchQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setView('QUIZ_PLAY');
  };

  const handleQuizCompleted = (results) => {
    setQuizResults(results);
    
    // Update user's XP in state and localStorage
    if (user) {
      // Calculate XP
      let baseXP = results.correctCount * 50;
      let multiplier = 1;
      if (results.difficulty.toLowerCase() === 'hard') multiplier = 2;
      if (results.difficulty.toLowerCase() === 'medium') multiplier = 1.5;
      let totalXP = Math.round(baseXP * multiplier);
      if (results.score === 100) {
        totalXP += 100;
      }
      
      const updatedUser = {
        ...user,
        xp: user.xp + totalXP
      };
      
      setUser(updatedUser);
      localStorage.setItem('aethermind_session_user', JSON.stringify(updatedUser));
    }

    setView('QUIZ_RESULTS');
  };

  const handleQuitQuiz = () => {
    if (window.confirm("Are you sure you want to exit the current study session? Progress will be lost.")) {
      setActiveQuiz(null);
      setView('DASHBOARD');
    }
  };

  const handleRestartDashboard = () => {
    setQuizResults(null);
    setActiveQuiz(null);
    setView('DASHBOARD');
  };

  // Render view router
  const renderView = () => {
    switch (view) {
      case 'AUTH':
        return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
      case 'DASHBOARD':
        return <Dashboard user={user} onLogout={handleLogout} onLaunchQuiz={handleLaunchQuiz} />;
      case 'QUIZ_PLAY':
        return <QuizPlayer quiz={activeQuiz} onQuizCompleted={handleQuizCompleted} onQuit={handleQuitQuiz} />;
      case 'QUIZ_RESULTS':
        return <QuizResults results={quizResults} username={user?.username || 'Scholar'} onRestart={handleRestartDashboard} />;
      default:
        return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Global Background decorative stars */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '15%', left: '20%', width: '2px', height: '2px', background: '#fff', borderRadius: '50%', opacity: 0.6 }} />
        <div style={{ position: 'absolute', top: '45%', left: '80%', width: '3px', height: '3px', background: '#fff', borderRadius: '50%', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '75%', left: '40%', width: '2px', height: '2px', background: '#fff', borderRadius: '50%', opacity: 0.4 }} />
        <div style={{ position: 'absolute', top: '25%', left: '85%', width: '1px', height: '1px', background: '#fff', borderRadius: '50%', opacity: 0.5 }} />
      </div>

      {/* Main viewport Container */}
      <main style={{ flex: 1, padding: '20px 0' }}>
        {renderView()}
      </main>

      {/* Footer Branding */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '30px 10px', 
        fontSize: '0.85rem', 
        color: 'var(--text-muted)',
        borderTop: '1px solid rgba(255,255,255,0.02)',
        background: 'rgba(5, 5, 15, 0.5)',
        marginTop: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <GraduationCap size={16} style={{ color: 'var(--neon-violet)' }} />
          <span style={{ fontWeight: '700', color: 'rgba(255,255,255,0.8)' }}>AETHERMIND CORE PORTAL</span>
        </div>
        <p>© 2026 AetherMind Cosmic Academy. Powered by Antigravity Agentic Synthesizers.</p>
      </footer>
      
    </div>
  );
}
