import React, { useState } from 'react';
import { GraduationCap, LogOut, Award, Sparkles, BookOpen, Clock, Heart, Users } from 'lucide-react';
import FileUploader from '../Quiz/FileUploader';
import Scoreboard from '../Scoreboard/Scoreboard';
import { createQuizFromFile } from '../Quiz/QuizEngine';

export default function Dashboard({ user, onLogout, onLaunchQuiz }) {
  const [showScoreboardOnly, setShowScoreboardOnly] = useState(false);
  const [stats, setStats] = useState({
    quizzesCompleted: 3,
    averageAccuracy: 86,
    activeStreak: 5
  });

  const handleQuizGenerated = (generatedQuiz) => {
    onLaunchQuiz(generatedQuiz);
  };

  const handleLaunchPreloadedSubject = (subjectId, subjectName) => {
    // Generate a quiz from a fake file match to load preloaded questions
    const mockFileName = `${subjectId}_notes.txt`;
    const quiz = createQuizFromFile(mockFileName, "", "medium", 5);
    onLaunchQuiz(quiz);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      
      {/* Premium Dashboard Header & Profile Navigation */}
      <header className="glass-panel" style={{ padding: '20px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '20px' }}>
        
        {/* Profile Branding */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ 
            width: '50px', 
            height: '50px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--neon-violet), var(--neon-pink))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem',
            fontWeight: '900',
            boxShadow: 'var(--glow-violet)'
          }}>
            {user.username.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px', color: '#fff' }}>
              Welcome, {user.username}
              <Sparkles size={16} style={{ color: 'var(--neon-amber)', animation: 'float 3s ease-in-out infinite' }} />
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Cosmic Scholar Rank Standings
            </p>
          </div>
        </div>

        {/* Global Nav Toggles */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button 
            onClick={() => setShowScoreboardOnly(!showScoreboardOnly)}
            className="btn-glow-outline"
            style={{ fontSize: '0.85rem', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Award size={14} style={{ color: 'var(--neon-pink)' }} />
            {showScoreboardOnly ? "Return to Workbench" : "View Scoreboard"}
          </button>
          
          <button 
            onClick={onLogout}
            style={{ 
              background: 'rgba(244, 63, 94, 0.05)', 
              border: '1px solid rgba(244, 63, 94, 0.2)', 
              color: 'var(--neon-rose)', 
              borderRadius: '12px',
              padding: '8px 14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.85rem',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e) => { e.target.style.background = 'rgba(244, 63, 94, 0.15)' }}
            onMouseLeave={(e) => { e.target.style.background = 'rgba(244, 63, 94, 0.05)' }}
          >
            <LogOut size={14} />
            Exit Portal
          </button>
        </div>
      </header>

      {showScoreboardOnly ? (
        /* ISOLATED SCOREBOARD VIEW */
        <div style={{ width: '100%', minHeight: '500px' }}>
          <Scoreboard highlightUser={user.username} />
        </div>
      ) : (
        /* STANDARD WORKBENCH LAYOUT */
        <div>
          {/* STATS MATRIX SECTION */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            
            {/* XP Level Card */}
            <div className="glass-panel metric-card" style={{ padding: '20px 24px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', tracking: '0.05em' }}>
                Accumulated Brain XP
              </span>
              <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', margin: '4px 0', display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                {user.xp}
                <span style={{ fontSize: '0.9rem', color: 'var(--neon-violet)', fontWeight: '600' }}>XP</span>
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                +200 XP registration bonus awarded
              </p>
            </div>

            {/* Quizzes Completed Card */}
            <div className="glass-panel metric-card emerald" style={{ padding: '20px 24px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', tracking: '0.05em' }}>
                Quizzes Solved
              </span>
              <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', margin: '4px 0' }}>
                {stats.quizzesCompleted}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                Active study sessions mapped
              </p>
            </div>

            {/* Accuracy Standing Card */}
            <div className="glass-panel metric-card amber" style={{ padding: '20px 24px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', tracking: '0.05em' }}>
                Session Accuracy Standings
              </span>
              <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', margin: '4px 0', display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                {stats.averageAccuracy}
                <span style={{ fontSize: '0.9rem', color: 'var(--neon-amber)', fontWeight: '600' }}>%</span>
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                Consistently in the top 15% range
              </p>
            </div>

            {/* Study Streak Card */}
            <div className="glass-panel metric-card" style={{ padding: '20px 24px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', tracking: '0.05em' }}>
                Daily Chrono Streak
              </span>
              <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', margin: '4px 0', display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                {stats.activeStreak}
                <span style={{ fontSize: '0.9rem', color: 'var(--neon-pink)', fontWeight: '600' }}>Days</span>
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                Consistently reviewing materials
              </p>
            </div>

          </div>

          {/* TWO COLUMN GRID: Left (Upload + Sandbox) | Right (Realtime Scoreboard) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '30px', alignItems: 'start' }}>
            
            {/* LEFT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              
              {/* File Uploader */}
              <FileUploader onQuizGenerated={handleQuizGenerated} />

              {/* Preloaded Subject Pack Card */}
              <div className="glass-panel" style={{ padding: '30px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <GraduationCap size={22} style={{ color: 'var(--neon-pink)' }} />
                  Expert Preloaded Academic Sandbox
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>
                  No files to upload right now? Explore our hand-crafted, high-fidelity sample study syllabi immediately!
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  
                  {/* Quantum Physics Topic */}
                  <div 
                    onClick={() => handleLaunchPreloadedSubject('physics', 'Quantum Physics & Cosmology')}
                    style={{ 
                      background: 'rgba(255,255,255,0.02)', 
                      border: '1px solid rgba(255,255,255,0.06)', 
                      borderRadius: '16px', 
                      padding: '16px', 
                      cursor: 'pointer', 
                      transition: 'var(--transition-smooth)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--neon-violet)'; e.currentTarget.style.background = 'rgba(139, 92, 246, 0.04)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.transform = 'translateX(0)' }}
                  >
                    <div>
                      <h4 style={{ fontWeight: '700', color: '#fff', fontSize: '0.95rem' }}>Quantum Physics & Cosmology</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Wave mechanics, relativity warp, Hawking black holes
                      </p>
                    </div>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(139,92,246,0.15)', color: 'var(--neon-violet)', padding: '4px 10px', borderRadius: '10px', fontWeight: '800' }}>
                      5 Qs
                    </span>
                  </div>

                  {/* Biology Topic */}
                  <div 
                    onClick={() => handleLaunchPreloadedSubject('biology', 'Cellular Biology & Genetics')}
                    style={{ 
                      background: 'rgba(255,255,255,0.02)', 
                      border: '1px solid rgba(255,255,255,0.06)', 
                      borderRadius: '16px', 
                      padding: '16px', 
                      cursor: 'pointer', 
                      transition: 'var(--transition-smooth)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--neon-emerald)'; e.currentTarget.style.background = 'rgba(16, 185, 129, 0.04)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.transform = 'translateX(0)' }}
                  >
                    <div>
                      <h4 style={{ fontWeight: '700', color: '#fff', fontSize: '0.95rem' }}>Cellular Biology & Genetics</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        RNA synthesis, mitochondrial ATP, mitosis phases, codominance
                      </p>
                    </div>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(16,185,129,0.15)', color: 'var(--neon-emerald)', padding: '4px 10px', borderRadius: '10px', fontWeight: '800' }}>
                      5 Qs
                    </span>
                  </div>

                  {/* Web Development Topic */}
                  <div 
                    onClick={() => handleLaunchPreloadedSubject('webdev', 'Modern Web Engineering')}
                    style={{ 
                      background: 'rgba(255,255,255,0.02)', 
                      border: '1px solid rgba(255,255,255,0.06)', 
                      borderRadius: '16px', 
                      padding: '16px', 
                      cursor: 'pointer', 
                      transition: 'var(--transition-smooth)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--neon-pink)'; e.currentTarget.style.background = 'rgba(236, 72, 153, 0.04)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.transform = 'translateX(0)' }}
                  >
                    <div>
                      <h4 style={{ fontWeight: '700', color: '#fff', fontSize: '0.95rem' }}>Modern Web Engineering</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        React reconciler, non-blocking Event Loop, WebSocket TCP protocols
                      </p>
                    </div>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(236,72,153,0.15)', color: 'var(--neon-pink)', padding: '4px 10px', borderRadius: '10px', fontWeight: '800' }}>
                      5 Qs
                    </span>
                  </div>

                </div>
              </div>

            </div>

            {/* RIGHT COLUMN (Live Leaderboard) */}
            <div>
              <Scoreboard highlightUser={user.username} />
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
