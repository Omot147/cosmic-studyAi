import React, { useState, useEffect, useRef } from 'react';
import { HelpCircle, ChevronRight, ChevronLeft, Clock, Sparkles, Lightbulb, AlertTriangle, ShieldCheck } from 'lucide-react';

// Premium HTML-based Math & Equation Formatter
export function formatMathText(text) {
  if (!text) return "";
  
  // Escape raw HTML tags for XSS protection, but preserve basic bold/italics markers
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Convert math exponents: x^2 -> x<sup>2</sup>, y^(n+1) -> y<sup>n+1</sup>
  html = html.replace(/([a-zA-Z0-9_\(\)])\^([a-zA-Z0-9_\-\+\(\)]+)/g, '$1<sup>$2</sup>');
  
  // Format square roots: sqrt(x) -> √x
  html = html.replace(/sqrt\((.*?)\)/gi, '√$1');
  
  // Render Greek letters and symbols
  html = html.replace(/\bpi\b/gi, 'π');
  html = html.replace(/\btheta\b/gi, 'θ');
  html = html.replace(/\blambda\b/gi, 'λ');
  html = html.replace(/\balpha\b/gi, 'α');
  html = html.replace(/\bbeta\b/gi, 'β');
  html = html.replace(/\bgamma\b/gi, 'γ');
  html = html.replace(/\binfinity\b/gi, '∞');
  html = html.replace(/\bdelta\b/gi, 'Δ');
  html = html.replace(/\bint\b/gi, '∫');
  
  // Render mathematical fractions in simple readable form: a/b -> <sup>a</sup>&frasl;<sub>b</sub>
  // Exclude standard URL paths or dates
  html = html.replace(/\b([a-zA-Z0-9_]{1,3})\/([a-zA-Z0-9_]{1,3})\b/g, '<sup>$1</sup>&frasl;<sub>$2</sub>');

  // If there are math blocks inside backticks, wrap in a gorgeous code frame
  html = html.replace(/`(.*?)`/g, '<code style="font-family: var(--font-mono); color: var(--neon-pink); background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.05); font-weight: 500;">$1</code>');

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function QuizPlayer({ quiz, onQuizCompleted, onQuit }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionId]: optionText }
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per question
  const [timerWarning, setTimerWarning] = useState(false);
  
  const timerRef = useRef(null);

  const currentQuestion = quiz.questions[currentIdx];
  const isLastQuestion = currentIdx === quiz.questions.length - 1;

  // Active Timer setup
  useEffect(() => {
    setTimeLeft(30); // Reset for each question
    setTimerWarning(false);
    setShowHint(false);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        if (prev <= 10) {
          setTimerWarning(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIdx]);

  const handleTimeOut = () => {
    // Save blank answer if timeout occurred
    if (!selectedAnswers[currentQuestion.id]) {
      setSelectedAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: "__TIMEOUT__"
      }));
    }
    
    // Auto advance or finish
    setTimeout(() => {
      if (isLastQuestion) {
        handleSubmit();
      } else {
        setCurrentIdx(prev => prev + 1);
      }
    }, 1500);
  };

  const handleOptionSelect = (option) => {
    if (selectedAnswers[currentQuestion.id]) return; // Lock choices once selected
    
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: option
    }));
  };

  const handleNext = () => {
    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    // Calculate score
    let correctCount = 0;
    const answeredDetails = quiz.questions.map(q => {
      const userAns = selectedAnswers[q.id] || "";
      const isCorrect = userAns.toLowerCase() === q.correctAnswer.toLowerCase();
      if (isCorrect) correctCount++;
      
      return {
        ...q,
        userAnswer: userAns,
        isCorrect: isCorrect
      };
    });

    const finalScorePercent = Math.round((correctCount / quiz.questions.length) * 100);
    
    onQuizCompleted({
      subject: quiz.subject,
      difficulty: quiz.difficulty,
      score: finalScorePercent,
      correctCount: correctCount,
      totalCount: quiz.questions.length,
      details: answeredDetails
    });
  };

  const getOptionClass = (option) => {
    const userChoice = selectedAnswers[currentQuestion.id];
    if (!userChoice) return "";
    
    if (userChoice === option) {
      return "selected";
    }
    return "";
  };

  // Progress Bar percentage
  const progressPercent = Math.round(((currentIdx + 1) / quiz.questions.length) * 100);

  return (
    <div className="glass-panel" style={{ padding: '35px', maxWidth: '750px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      
      {/* Quiz Player Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', tracking: '0.1em', background: 'rgba(139,92,246,0.15)', color: 'var(--neon-violet)', padding: '4px 10px', borderRadius: '10px' }}>
            {quiz.difficulty} MODE
          </span>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '6px', color: '#fff' }}>
            {quiz.subject}
          </h1>
        </div>

        {/* Circular Countdown Timer */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          padding: '6px 14px', 
          borderRadius: '20px', 
          background: timerWarning ? 'rgba(244,63,94,0.12)' : 'rgba(255,255,255,0.03)',
          border: `1px solid ${timerWarning ? 'var(--neon-rose)' : 'rgba(255,255,255,0.05)'}`,
          boxShadow: timerWarning ? '0 0 10px rgba(244,63,94,0.2)' : 'none',
          transition: 'all 0.3s ease'
        }}>
          <Clock size={16} className={timerWarning ? 'floating' : ''} style={{ color: timerWarning ? 'var(--neon-rose)' : 'var(--neon-violet)', animationDuration: '1.5s' }} />
          <span style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '1.1rem', 
            fontWeight: '700', 
            color: timerWarning ? 'var(--neon-rose)' : '#fff' 
          }}>
            0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
          </span>
        </div>
      </div>

      {/* Progress linear bar */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: '600' }}>
          <span>Active Session Matrix</span>
          <span>Question {currentIdx + 1} of {quiz.questions.length}</span>
        </div>
        <div style={{ width: '100%', height: '5px', background: 'rgba(255,255,255,0.06)', borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, var(--neon-indigo), var(--neon-violet))', transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)', boxShadow: '0 0 8px var(--neon-indigo)' }} />
        </div>
      </div>

      {/* Sliding Question Body Card */}
      <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        
        {/* Question Statement */}
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', lineHeight: '1.5', color: '#f8fafc', marginBottom: '25px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <HelpCircle size={24} style={{ color: 'var(--neon-indigo)', flexShrink: 0, marginTop: '2px' }} />
            {formatMathText(currentQuestion.question)}
          </h2>

          {/* Multiple Choices */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
            {currentQuestion.options.map((option, idx) => {
              const letter = String.fromCharCode(65 + idx); // A, B, C, D
              const optClass = getOptionClass(option);
              const isLocked = !!selectedAnswers[currentQuestion.id];
              const isCorrectAnswer = option.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
              
              let choiceStyle = {};
              if (optClass === "selected") {
                choiceStyle = {
                  borderColor: isCorrectAnswer ? 'var(--neon-emerald)' : 'var(--neon-violet)',
                  background: isCorrectAnswer ? 'rgba(16, 185, 129, 0.1)' : 'rgba(139, 92, 246, 0.1)',
                  boxShadow: isCorrectAnswer ? '0 0 10px rgba(16, 185, 129, 0.2)' : '0 0 10px rgba(139, 92, 246, 0.2)'
                };
              } else if (isLocked && isCorrectAnswer) {
                // If locked, highlight correct answer subtly
                choiceStyle = {
                  borderColor: 'rgba(16, 185, 129, 0.5)',
                  background: 'rgba(16, 185, 129, 0.05)'
                };
              }

              return (
                <div 
                  key={idx} 
                  className={`quiz-option ${optClass}`}
                  onClick={() => handleOptionSelect(option)}
                  style={{ 
                    ...choiceStyle,
                    opacity: isLocked && !isCorrectAnswer && optClass !== "selected" ? 0.5 : 1,
                    cursor: isLocked ? 'not-allowed' : 'pointer'
                  }}
                >
                  <span style={{ 
                    width: '28px', 
                    height: '28px', 
                    borderRadius: '8px', 
                    background: optClass === "selected" ? (isCorrectAnswer ? 'var(--neon-emerald)' : 'var(--neon-violet)') : 'rgba(255,255,255,0.06)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '0.85rem',
                    marginRight: '15px',
                    border: '1px solid rgba(255,255,255,0.08)'
                  }}>
                    {letter}
                  </span>
                  <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>
                    {formatMathText(option)}
                  </span>
                  
                  {isLocked && isCorrectAnswer && (
                    <ShieldCheck size={18} style={{ color: 'var(--neon-emerald)', marginLeft: 'auto' }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Time Limit Timeout warning */}
          {selectedAnswers[currentQuestion.id] === "__TIMEOUT__" && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', borderRadius: '10px', background: 'rgba(244,63,94,0.1)', border: '1px solid var(--neon-rose)', color: 'var(--neon-rose)', marginBottom: '20px', fontSize: '0.85rem', fontWeight: '600' }}>
              <AlertTriangle size={16} />
              Chronometer expired! The correct answer was "{formatMathText(currentQuestion.correctAnswer)}".
            </div>
          )}
        </div>

        {/* AI Hint Integration */}
        <div>
          {showHint ? (
            <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px', background: 'rgba(139,92,246,0.06)', borderColor: 'rgba(139,92,246,0.2)', borderStyle: 'dashed', borderRadius: '12px' }}>
              <p style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: '700', color: 'var(--neon-violet)', marginBottom: '6px' }}>
                <Lightbulb size={14} className="floating" style={{ animationDuration: '2s' }} />
                Aether-AI Clue Synthesized:
              </p>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)', fontStyle: 'italic', lineHeight: '1.4' }}>
                {formatMathText(currentQuestion.hint)}
              </p>
            </div>
          ) : (
            <button 
              type="button" 
              onClick={() => setShowHint(true)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '20px', textDecoration: 'underline' }}
            >
              <Lightbulb size={14} style={{ color: 'var(--neon-amber)' }} />
              Need a Clue? Consult Aether-AI Hint
            </button>
          )}

          {/* Navigation panel */}
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '20px' }}>
            <button 
              type="button" 
              className="btn-glow-outline" 
              style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', border: '1px solid rgba(255,255,255,0.1)' }}
              onClick={onQuit}
            >
              Terminate Session
            </button>

            <div style={{ display: 'flex', gap: '10px' }}>
              {currentIdx > 0 && (
                <button 
                  type="button" 
                  className="btn-glow-outline" 
                  style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', border: '1px solid rgba(255,255,255,0.1)' }}
                  onClick={handlePrev}
                >
                  <ChevronLeft size={16} />
                  Prev
                </button>
              )}

              {isLastQuestion ? (
                <button 
                  type="button" 
                  className="btn-glow" 
                  disabled={!selectedAnswers[currentQuestion.id]}
                  style={{ opacity: !selectedAnswers[currentQuestion.id] ? 0.6 : 1 }}
                  onClick={handleSubmit}
                >
                  Finalize Review
                  <Sparkles size={16} />
                </button>
              ) : (
                <button 
                  type="button" 
                  className="btn-glow" 
                  disabled={!selectedAnswers[currentQuestion.id]}
                  style={{ opacity: !selectedAnswers[currentQuestion.id] ? 0.6 : 1 }}
                  onClick={handleNext}
                >
                  Next Question
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
