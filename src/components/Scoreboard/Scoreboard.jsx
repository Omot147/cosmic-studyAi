import React, { useState, useEffect } from 'react';
import { Award, Trophy, Search, Star, Book, ShieldAlert, Sparkles, Filter } from 'lucide-react';

const INITIAL_LEADERBOARD = [
  { id: 'sc-1', username: 'AetherSage', subject: 'Quantum Physics & Cosmology', difficulty: 'hard', score: 100, xp: 450, date: 'May 24, 2026' },
  { id: 'sc-2', username: 'BioChemist', subject: 'Cellular Biology & Genetics', difficulty: 'medium', score: 100, xp: 320, date: 'May 23, 2026' },
  { id: 'sc-3', username: 'FullStackDev', subject: 'Modern Web Engineering', difficulty: 'hard', score: 80, xp: 350, date: 'May 25, 2026' },
  { id: 'sc-4', username: 'HistoryNerd', subject: 'World History & Revolutions', difficulty: 'easy', score: 100, xp: 200, date: 'May 22, 2026' },
  { id: 'sc-5', username: 'CosmicSchol', subject: 'Quantum Physics & Cosmology', difficulty: 'medium', score: 80, xp: 280, date: 'May 24, 2026' },
  { id: 'sc-6', username: 'NeuralMind', subject: 'Active Learning Science', difficulty: 'medium', score: 80, xp: 260, date: 'May 21, 2026' },
  { id: 'sc-7', username: 'CodeCraft', subject: 'Modern Web Engineering', difficulty: 'easy', score: 100, xp: 200, date: 'May 25, 2026' }
];

export default function Scoreboard({ highlightUser }) {
  const [scores, setScores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');

  useEffect(() => {
    // Read from localStorage
    const savedScores = localStorage.getItem('aethermind_scoreboard');
    if (savedScores) {
      try {
        setScores(JSON.parse(savedScores));
      } catch (e) {
        setScores(INITIAL_LEADERBOARD);
      }
    } else {
      localStorage.setItem('aethermind_scoreboard', JSON.stringify(INITIAL_LEADERBOARD));
      setScores(INITIAL_LEADERBOARD);
    }
  }, []);

  // Filter and sort scores
  const filteredScores = scores
    .filter(row => {
      const matchSearch = row.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          row.subject.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDifficulty = filterDifficulty === 'all' || row.difficulty.toLowerCase() === filterDifficulty.toLowerCase();
      const matchSubject = filterSubject === 'all' || 
                           (filterSubject === 'preloaded' && ['Quantum Physics & Cosmology', 'Cellular Biology & Genetics', 'Modern Web Engineering'].includes(row.subject)) ||
                           (filterSubject === 'custom' && !['Quantum Physics & Cosmology', 'Cellular Biology & Genetics', 'Modern Web Engineering'].includes(row.subject));
      
      return matchSearch && matchDifficulty && matchSubject;
    })
    // Sort primarily by Score (descending), then by XP (descending), then by date
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.xp - a.xp;
    });

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy size={20} className="medal-gold" />;
      case 2:
        return <Trophy size={18} className="medal-silver" />;
      case 3:
        return <Trophy size={18} className="medal-bronze" />;
      default:
        return <span style={{ color: 'var(--text-muted)', fontWeight: '700', fontSize: '0.9rem', width: '20px', textAlign: 'center' }}>{rank}</span>;
    }
  };

  const getDiffBadgeColor = (diff) => {
    switch (diff.toLowerCase()) {
      case 'hard': return 'rgba(244, 63, 94, 0.15)';
      case 'medium': return 'rgba(139, 92, 246, 0.15)';
      case 'easy': return 'rgba(16, 185, 129, 0.15)';
      default: return 'rgba(255, 255, 255, 0.08)';
    }
  };

  const getDiffTextColor = (diff) => {
    switch (diff.toLowerCase()) {
      case 'hard': return 'var(--neon-rose)';
      case 'medium': return 'var(--neon-violet)';
      case 'easy': return 'var(--neon-emerald)';
      default: return '#fff';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '30px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Award size={24} style={{ color: 'var(--neon-pink)', filter: 'drop-shadow(0 0 8px rgba(236,72,153,0.5))' }} />
          Cosmic Academy Leaderboard
        </h2>
        <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '5px 12px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
          Realtime Persistent Rankings
        </span>
      </div>

      {/* Filter and Search Bar controls */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        
        {/* Search */}
        <div style={{ position: 'relative', flex: '2', minWidth: '220px' }}>
          <input
            type="text"
            placeholder="Search scholar or subject..."
            className="auth-input"
            style={{ paddingLeft: '40px', background: 'rgba(255,255,255,0.03)' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search size={16} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        </div>

        {/* Difficulty Filter */}
        <div style={{ flex: '1', minWidth: '130px', position: 'relative' }}>
          <select
            className="auth-input"
            style={{ paddingLeft: '15px', background: 'rgba(255,255,255,0.03)', color: '#fff', cursor: 'pointer' }}
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
          >
            <option value="all" style={{ background: 'var(--bg-space-light)' }}>All Difficulties</option>
            <option value="easy" style={{ background: 'var(--bg-space-light)' }}>Easy Only</option>
            <option value="medium" style={{ background: 'var(--bg-space-light)' }}>Medium Only</option>
            <option value="hard" style={{ background: 'var(--bg-space-light)' }}>Hard Only</option>
          </select>
        </div>

        {/* Origin Subject Filter */}
        <div style={{ flex: '1', minWidth: '130px', position: 'relative' }}>
          <select
            className="auth-input"
            style={{ paddingLeft: '15px', background: 'rgba(255,255,255,0.03)', color: '#fff', cursor: 'pointer' }}
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
          >
            <option value="all" style={{ background: 'var(--bg-space-light)' }}>All Materials</option>
            <option value="preloaded" style={{ background: 'var(--bg-space-light)' }}>Standard Subjects</option>
            <option value="custom" style={{ background: 'var(--bg-space-light)' }}>Uploaded Files</option>
          </select>
        </div>
      </div>

      {/* Leaderboard Table List */}
      <div style={{ flex: 1, overflowY: 'auto', maxHeight: '380px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.15)' }}>
        {filteredScores.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            <ShieldAlert size={32} style={{ color: 'var(--neon-pink)', marginBottom: '10px' }} />
            <p>No high scores matched your search criteria.</p>
          </div>
        ) : (
          <div style={{ minWidth: '550px' }}>
            {/* Table Header */}
            <div style={{ display: 'flex', padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)', fontWeight: '600', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <div style={{ width: '8%' }}>RANK</div>
              <div style={{ width: '25%' }}>SCHOLAR</div>
              <div style={{ width: '37%' }}>STUDY SUBJECT</div>
              <div style={{ width: '15%', textAlign: 'center' }}>DIFFICULTY</div>
              <div style={{ width: '15%', textAlign: 'right' }}>ACCURACY / XP</div>
            </div>

            {/* Table Rows */}
            {filteredScores.map((row, idx) => {
              const rank = idx + 1;
              const isHighlight = highlightUser && row.username.toLowerCase() === highlightUser.toLowerCase();
              
              return (
                <div 
                  key={row.id || idx} 
                  className="score-row"
                  style={{ 
                    display: 'flex', 
                    padding: '14px 20px', 
                    alignItems: 'center',
                    borderBottom: '1px solid rgba(255,255,255,0.03)',
                    background: isHighlight ? 'rgba(139, 92, 246, 0.08)' : (rank % 2 === 0 ? 'rgba(255, 255, 255, 0.01)' : 'transparent'),
                    borderLeft: isHighlight ? '3px solid var(--neon-violet)' : '3px solid transparent'
                  }}
                >
                  {/* Rank */}
                  <div style={{ width: '8%', display: 'flex', alignItems: 'center' }}>
                    {getRankBadge(rank)}
                  </div>

                  {/* Scholar */}
                  <div style={{ width: '25%', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ 
                      width: '28px', 
                      height: '28px', 
                      borderRadius: '50%', 
                      background: `linear-gradient(135deg, ${row.username.charCodeAt(0) % 2 === 0 ? 'var(--neon-violet)' : 'var(--neon-pink)'}, ${row.username.charCodeAt(1) % 2 === 0 ? 'var(--neon-indigo)' : 'var(--neon-emerald)'})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.8rem',
                      fontWeight: '800',
                      color: '#fff',
                      boxShadow: isHighlight ? '0 0 8px var(--neon-violet)' : 'none'
                    }}>
                      {row.username.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <span style={{ fontWeight: '600', color: isHighlight ? 'var(--neon-violet)' : '#fff', fontSize: '0.9rem' }}>
                        {row.username}
                      </span>
                      {isHighlight && (
                        <span style={{ fontSize: '0.65rem', marginLeft: '6px', background: 'var(--neon-violet)', color: '#fff', padding: '1px 5px', borderRadius: '4px', fontWeight: '800' }}>
                          YOU
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div style={{ width: '37%', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.9)' }}>
                    <Book size={14} style={{ color: 'var(--text-muted)' }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={row.subject}>
                      {row.subject}
                    </span>
                  </div>

                  {/* Difficulty */}
                  <div style={{ width: '15%', display: 'flex', justifyContent: 'center' }}>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      fontWeight: '700', 
                      textTransform: 'uppercase',
                      padding: '4px 10px', 
                      borderRadius: '20px', 
                      background: getDiffBadgeColor(row.difficulty),
                      color: getDiffTextColor(row.difficulty),
                      border: `1px solid rgba(255,255,255,0.03)`
                    }}>
                      {row.difficulty}
                    </span>
                  </div>

                  {/* Accuracy & XP */}
                  <div style={{ width: '15%', textAlign: 'right' }}>
                    <div style={{ fontWeight: '800', color: 'var(--neon-emerald)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                      {row.score}%
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      +{row.xp} XP
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Sparkles size={12} style={{ color: 'var(--neon-amber)' }} />
          Earn 100% accuracy on Hard Mode for maximum Leaderboard points!
        </p>
        <button 
          onClick={() => {
            if (window.confirm("Are you sure you want to restore the default scoreboard rankings?")) {
              localStorage.setItem('aethermind_scoreboard', JSON.stringify(INITIAL_LEADERBOARD));
              setScores(INITIAL_LEADERBOARD);
            }
          }}
          style={{ background: 'none', border: 'none', color: 'rgba(244, 63, 94, 0.6)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '500', textDecoration: 'underline' }}
        >
          Reset Scores
        </button>
      </div>
    </div>
  );
}
