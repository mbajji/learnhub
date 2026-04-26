import { useState, useEffect } from 'react';
import { generateAllProblems, SUBJECT_COLORS } from '../utils/allProblems';
import type { Problem } from '../utils/allProblems';
import './Home.css';

type AnswerState = { selected: string | null; correct: boolean | null };

export function Home() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});
  const [streak] = useState(3);
  const [timeLeft, setTimeLeft] = useState(600);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    loadNewProblems();
  }, []);

  useEffect(() => {
    if (!timerActive) return;
    if (timeLeft <= 0) { setSubmitted(true); setTimerActive(false); return; }
    const t = setInterval(() => setTimeLeft(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [timerActive, timeLeft]);

  function loadNewProblems() {
    setLoading(true);
    setAnswers({});
    setSubmitted(false);
    setShowExplanation({});
    setTimeLeft(600);
    setTimerActive(false);
    setTimeout(() => {
      setProblems(generateAllProblems(10));
      setLoading(false);
    }, 800);
  }

  function startTimer() {
    setTimerActive(true);
  }

  function selectAnswer(problemId: number, option: string) {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [problemId]: { selected: option, correct: null } }));
  }

  function submitAll() {
    if (Object.keys(answers).length < problems.length) {
      const unanswered = problems.filter(p => !answers[p.id]?.selected).length;
      if (unanswered > 0 && !confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) return;
    }
    const graded: Record<number, AnswerState> = {};
    problems.forEach(p => {
      const sel = answers[p.id]?.selected ?? null;
      graded[p.id] = { selected: sel, correct: sel === p.answer };
    });
    setAnswers(graded);
    setSubmitted(true);
    setTimerActive(false);
    saveScore(graded);
  }

  function saveScore(graded: Record<number, AnswerState>) {
    const score = Object.values(graded).filter(a => a.correct).length;
    const history = JSON.parse(localStorage.getItem('mathrise_history') || '[]');
    history.unshift({ date: new Date().toLocaleDateString(), score, total: problems.length });
    localStorage.setItem('mathrise_history', JSON.stringify(history.slice(0, 30)));
  }

  const score = submitted ? Object.values(answers).filter(a => a.correct).length : 0;
  const answered = Object.values(answers).filter(a => a.selected).length;
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="home-page">
      <div className="home-header">
        <div className="header-left">
          <h1 className="page-title">Daily Challenge</h1>
          <p className="page-subtitle">10 questions across your subjects · Refresh daily</p>
        </div>
        <div className="header-stats">
          <div className="streak-badge">
            <span className="streak-fire">🔥</span>
            <span className="streak-count">{streak}</span>
            <span className="streak-label">day streak</span>
          </div>
          {timerActive && (
            <div className={`timer-badge ${timeLeft < 60 ? 'timer-badge--urgent' : ''}`}>
              ⏱ {formatTime(timeLeft)}
            </div>
          )}
        </div>
      </div>

      {submitted && (
        <div className={`score-banner ${score >= 8 ? 'score-banner--great' : score >= 5 ? 'score-banner--ok' : 'score-banner--low'}`}>
          <div className="score-banner-content">
            <span className="score-emoji">{score >= 8 ? '🎉' : score >= 5 ? '👍' : '💪'}</span>
            <div>
              <p className="score-main">{score}/10 correct</p>
              <p className="score-sub">
                {score >= 8 ? 'Outstanding! You crushed it.' : score >= 5 ? 'Good work! Keep practicing.' : 'Keep going — you\'ll get it!'}
              </p>
            </div>
          </div>
          <button className="btn-new" onClick={loadNewProblems}>New Problems</button>
        </div>
      )}

      <div className="controls-bar">
        {!timerActive && !submitted && (
          <button className="btn-timer" onClick={startTimer}>⏱ Start Timer (10 min)</button>
        )}
        <div className="progress-pill">
          {answered}/{problems.length} answered
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(answered / 10) * 100}%` }} />
          </div>
        </div>
        {!submitted && (
          <button className="btn-submit" onClick={submitAll} disabled={answered === 0}>
            Submit Answers
          </button>
        )}
        {submitted && (
          <button className="btn-new-outline" onClick={loadNewProblems}>🔄 Generate New Problems</button>
        )}
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner" />
          <p className="loading-text">Generating problems with AI...</p>
        </div>
      ) : (
        <div className="problems-grid">
          {problems.map((p, idx) => {
            const state = answers[p.id];
            const isAnswered = !!state?.selected;
            const isCorrect = state?.correct;
            return (
              <div
                key={p.id}
                className={`problem-card ${submitted && isCorrect ? 'problem-card--correct' : ''} ${submitted && isAnswered && !isCorrect ? 'problem-card--wrong' : ''}`}
              >
                <div className="problem-header">
                  <span className="problem-number">#{idx + 1}</span>
                  <div className="problem-tags">
                    <span className="tag" style={{ background: SUBJECT_COLORS[p.subject] + '22', color: SUBJECT_COLORS[p.subject] }}>
                      {p.subject}
                    </span>
                  </div>
                  {submitted && (
                    <span className="result-icon">{isAnswered && isCorrect ? '✅' : '❌'}</span>
                  )}
                </div>

                <p className="problem-question">{p.question}</p>

                <div className="options-grid">
                  {p.options.map(opt => {
                    const isSelected = state?.selected === opt;
                    const isCorrectOpt = submitted && String(p.answer) === opt;
                    const isWrongSelected = submitted && isSelected && !isCorrect;
                    return (
                      <button
                        key={opt}
                        className={`option-btn
                          ${isSelected && !submitted ? 'option-btn--selected' : ''}
                          ${isCorrectOpt ? 'option-btn--correct' : ''}
                          ${isWrongSelected ? 'option-btn--wrong' : ''}
                        `}
                        onClick={() => selectAnswer(p.id, opt)}
                        disabled={submitted}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="explanation-section">
                    <button
                      className="explain-toggle"
                      onClick={() => setShowExplanation(prev => ({ ...prev, [p.id]: !prev[p.id] }))}
                    >
                      {showExplanation[p.id] ? '▲ Hide' : '▼ Show'} Explanation
                    </button>
                    {showExplanation[p.id] && (
                      <p className="explanation-text">{p.explanation}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
