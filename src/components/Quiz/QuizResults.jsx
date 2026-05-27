import React, { useState, useEffect } from 'react';
import { Award, RefreshCw, CheckCircle, XCircle, ArrowLeft, Trophy, Sparkles, BookOpen, AlertTriangle } from 'lucide-react';
import Confetti from '../Common/Confetti';
import { formatMathText } from './QuizPlayer'; // Import the math formatter we just created!

export default function QuizResults({ results, username, onRestart }) {
  const [submitted, setSubmitted] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const [rankTitle, setRankTitle] = useState('');
  const [rankBadge, setRankBadge] = useState('');

  // Calculate stats on load
  useEffect(() => {
    // 1. Calculate XP
    let baseXP = results.correctCount * 50;
    let multiplier = 1;
    if (results.difficulty.toLowerCase() === 'hard') multiplier = 2;
    if (results.difficulty.toLowerCase() === 'medium') multiplier = 1.5;
    
    let totalXP = Math.round(baseXP * multiplier);
    
    // Perfect Score Bonus
    if (results.score === 100) {
      totalXP += 100;
    }
    setXpEarned(totalXP);

    // 2. Determine academic badge and rank title
    if (results.score === 100) {
      setRankTitle('Cosmic Scholar');
      setRankBadge('🌟');
    } else if (results.score >= 70) {
      setRankTitle('Elite Sage');
      setRankBadge('🧠');
    } else if (results.score >= 50) {
      setRankTitle('Aether Novice');
      setRankBadge('☄️');
    } else {
      setRankTitle('Quantum Apprentice');
      setRankBadge('🛸');
    }
  }, [results]);

  const handleClaimScoreboard = () => {
    if (submitted) return;

    // Read existing scoreboard from localStorage
    const savedScores = localStorage.getItem('aethermind_scoreboard');
    let scores = [];
    if (savedScores) {
      try {
        scores = JSON.parse(savedScores);
      } catch (e) {
        scores = [];
      }
    }

    // Append user's score
    const newEntry = {
      id: `sc-user-${Date.now()}`,
      username: username,
      subject: results.subject,
      difficulty: results.difficulty,
      score: results.score,
      xp: xpEarned,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    const updatedScores = [newEntry, ...scores];
    localStorage.setItem('aethermind_scoreboard', JSON.stringify(updatedScores));
    
    setSubmitted(true);
  };

  const getScoreCircleColor = () => {
    if (results.score >= 80) return 'var(--neon-emerald)';
    if (results.score >= 50) return 'var(--neon-violet)';
    return 'var(--neon-rose)';
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Confetti Explosion for good performance! */}
      {results.score >= 60 && <Confetti />}

      <div className="glass-panel" style={{ padding: '35px', marginBottom: '30px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        
        {/* Subtle decorative glow overlay */}
        <div style={{ 
          position: 'absolute', 
          top: '-10%', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          width: '60%', 
          height: '250px', 
          background: `radial-gradient(ellipse, ${getScoreCircleColor()}15, transparent 70%)`,
          zIndex: 0 
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ fontSize: '3.5rem' }}>{rankBadge}</span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '800', margin: '10px 0 5px 0', color: '#fff' }}>
            Diagnostic Matrix Finalized
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px' }}>
            Academic score calculated for <span style={{ color: '#fff', fontWeight: '600' }}>{results.subject}</span>
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '35px' }}>
            
            {/* Massive Circular score meter */}
            <div style={{ 
              width: '140px', 
              height: '140px', 
              borderRadius: '50%', 
              border: `5px solid rgba(255,255,255,0.05)`, 
              borderTopColor: getScoreCircleColor(), 
              borderRightColor: results.score >= 50 ? getScoreCircleColor() : 'rgba(255,255,255,0.05)',
              borderBottomColor: results.score >= 80 ? getScoreCircleColor() : 'rgba(255,255,255,0.05)',
              display: 'flex', 
              flexDirection: 'column',
              justifyContent: 'center', 
              alignItems: 'center',
              boxShadow: `0 0 25px ${getScoreCircleColor()}15`,
              background: 'rgba(0,0,0,0.2)'
            }}>
              <span style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-mono)' }}>
                {results.score}%
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', tracking: '0.05em', fontWeight: '600' }}>
                ACCURACY
              </span>
            </div>

            {/* Academic stats layout */}
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: '600' }}>
                  STUDENT CODE
                </span>
                <span style={{ fontSize: '1.1rem', fontWeight: '700', color: '#fff' }}>
                  {username}
                </span>
              </div>

              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: '600' }}>
                  ACADEMIC RANK UNLOCKED
                </span>
                <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--neon-pink)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Sparkles size={16} style={{ color: 'var(--neon-amber)' }} />
                  {rankTitle}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '20px' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: '600' }}>
                    CORRECTNESS
                  </span>
                  <span style={{ fontSize: '1rem', fontWeight: '700', color: '#fff' }}>
                    {results.correctCount} / {results.totalCount} Qs
                  </span>
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', fontWeight: '600' }}>
                    BRAIN XP EARNED
                  </span>
                  <span style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--neon-emerald)' }}>
                    +{xpEarned} XP
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Submit to scoreboard section */}
          <div style={{ 
            background: 'rgba(255,255,255,0.02)', 
            border: '1px solid rgba(255,255,255,0.05)', 
            borderRadius: '16px', 
            padding: '20px', 
            maxWidth: '500px', 
            margin: '0 auto 20px auto', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <div style={{ textAlign: 'left' }}>
              <h4 style={{ fontWeight: '700', fontSize: '0.95rem', color: '#fff' }}>
                Claim Leaderboard Glory
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                Save this high score to the global scoreboard.
              </p>
            </div>

            <button 
              onClick={handleClaimScoreboard}
              disabled={submitted}
              className={`btn-glow ${submitted ? 'btn-glow-emerald' : ''}`}
              style={{ padding: '10px 20px', fontSize: '0.85rem' }}
            >
              {submitted ? (
                <>
                  Rank Registered!
                  <CheckCircle size={16} />
                </>
              ) : (
                <>
                  Register High Score
                  <Trophy size={16} />
                </>
              )}
            </button>
          </div>

          <button 
            type="button" 
            className="btn-glow-outline" 
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem' }}
            onClick={onRestart}
          >
            <ArrowLeft size={16} />
            Return to Study Workbench
          </button>

        </div>
      </div>

      {/* DETAILED DIAGNOSTIC REVIEW OF QUESTIONS */}
      <div className="glass-panel" style={{ padding: '30px' }}>
        <h2 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BookOpen size={20} style={{ color: 'var(--neon-violet)' }} />
          Aether-AI Post-Session Diagnostic Key
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '25px', lineHeight: '1.4' }}>
          Review the correctness patterns of your answers. Consult the AI synthesized textbook justifications below to patch active memory gaps.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {results.details.map((q, idx) => (
            <div 
              key={q.id} 
              style={{ 
                border: '1px solid rgba(255,255,255,0.05)', 
                borderRadius: '16px', 
                padding: '20px', 
                background: q.isCorrect ? 'rgba(16, 185, 129, 0.02)' : 'rgba(244, 63, 94, 0.02)',
                borderLeft: `4px solid ${q.isCorrect ? 'var(--neon-emerald)' : 'var(--neon-rose)'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                  QUESTION {idx + 1}
                </span>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: '700', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '4px',
                  color: q.isCorrect ? 'var(--neon-emerald)' : 'var(--neon-rose)' 
                }}>
                  {q.isCorrect ? (
                    <>
                      <CheckCircle size={14} />
                      CORRECT
                    </>
                  ) : (
                    <>
                      <XCircle size={14} />
                      INCORRECT
                    </>
                  )}
                </span>
              </div>

              <h3 style={{ fontSize: '1.05rem', fontWeight: '600', color: '#fff', marginBottom: '15px', lineHeight: '1.4' }}>
                {formatMathText(q.question)}
              </h3>

              {/* Answers breakdown */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '15px', fontSize: '0.9rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>YOUR ANSWER</span>
                  <span style={{ 
                    fontWeight: '600', 
                    color: q.userAnswer === "__TIMEOUT__" ? 'var(--neon-rose)' : (q.isCorrect ? 'var(--neon-emerald)' : 'var(--neon-rose)'),
                    fontStyle: q.userAnswer === "__TIMEOUT__" ? 'italic' : 'normal'
                  }}>
                    {q.userAnswer === "__TIMEOUT__" ? "Timeout (No Response)" : formatMathText(q.userAnswer) || "Unanswered"}
                  </span>
                </div>

                {!q.isCorrect && (
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>CORRECT ANSWER</span>
                    <span style={{ fontWeight: '600', color: 'var(--neon-emerald)' }}>
                      {formatMathText(q.correctAnswer)}
                    </span>
                  </div>
                )}
              </div>

              {/* Textbook Explanation */}
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '10px', fontSize: '0.85rem', border: '1px solid rgba(255,255,255,0.03)', lineHeight: '1.5' }}>
                <span style={{ fontWeight: '700', color: 'var(--neon-violet)', display: 'block', marginBottom: '4px' }}>
                  Aether-AI Justification Matrix:
                </span>
                <span style={{ color: 'rgba(255,255,255,0.85)' }}>
                  {formatMathText(q.explanation)}
                </span>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
