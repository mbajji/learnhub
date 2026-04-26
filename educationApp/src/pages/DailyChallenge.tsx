import { useState, useEffect, useRef } from 'react';
import { generateAllProblems, SUBJECT_COLORS } from '../utils/allProblems';
import type { Problem } from '../utils/allProblems';
import './DailyChallenge.css';

type Phase = 'countdown' | 'playing' | 'finished';

const TOTAL_SECONDS = 180; // 3-minute challenge

interface ScoreEntry { name: string; score: number; correct: number; total: number; timeUsed: number; subject: string; }

export function DailyChallenge() {
  const [phase, setPhase] = useState<Phase>('countdown');
  const [problems, setProblems] = useState<Problem[]>([]);
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [results, setResults] = useState<{ problem: Problem; chose: string | null; correct: boolean }[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const feedbackRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setProblems(generateAllProblems(10));
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { finishChallenge(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [phase]);

  function startChallenge() {
    setPhase('playing');
    setCurrent(0);
    setResults([]);
    setTimeLeft(TOTAL_SECONDS);
  }

  function finishChallenge(fromTimer = false) {
    if (timerRef.current) clearInterval(timerRef.current);
    if (feedbackRef.current) clearTimeout(feedbackRef.current);
    // if timer ran out mid-question, count unanswered
    if (fromTimer && feedback === null && selected === null) {
      setResults(prev => {
        const remaining = problems.slice(current).map(p => ({ problem: p, chose: null, correct: false }));
        return [...prev, ...remaining];
      });
    }
    setPhase('finished');
    setShowModal(true);
  }

  function handleAnswer(opt: string) {
    if (feedback !== null) return;
    setSelected(opt);
    const isCorrect = opt === problems[current].answer;
    setFeedback(isCorrect ? 'correct' : 'wrong');

    feedbackRef.current = setTimeout(() => {
      setResults(prev => [...prev, { problem: problems[current], chose: opt, correct: isCorrect }]);
      if (current + 1 >= problems.length) {
        finishChallenge();
      } else {
        setCurrent(c => c + 1);
        setSelected(null);
        setFeedback(null);
      }
    }, 700);
  }

  function skipQuestion() {
    if (feedback !== null) return;
    setResults(prev => [...prev, { problem: problems[current], chose: null, correct: false }]);
    if (current + 1 >= problems.length) {
      finishChallenge();
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setFeedback(null);
    }
  }

  async function submitScore() {
    if (!name.trim()) { setSubmitError('Please enter your name.'); return; }
    setSubmitting(true);
    setSubmitError('');
    const timeUsed = TOTAL_SECONDS - timeLeft;
    const correct = results.filter(r => r.correct).length;
    const score = correct * 100 + timeLeft * 2;
    const entry: ScoreEntry = { name: name.trim(), score, correct, total: problems.length, timeUsed, subject: 'Mixed' };
    try {
      const res = await fetch('/api/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
      if (!res.ok) throw new Error('Server error');
      setSubmitted(true);
    } catch {
      setSubmitError('Could not save score. Make sure the backend is running (npm run dev:backend).');
    } finally {
      setSubmitting(false);
    }
  }

  function restart() {
    setProblems(generateAllProblems(10));
    setCurrent(0);
    setResults([]);
    setSelected(null);
    setFeedback(null);
    setPhase('countdown');
    setShowModal(false);
    setSubmitted(false);
    setName('');
    setSubmitError('');
    setTimeLeft(TOTAL_SECONDS);
  }

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const pct = ((TOTAL_SECONDS - timeLeft) / TOTAL_SECONDS) * 100;
  const correct = results.filter(r => r.correct).length;
  const finalScore = correct * 100 + timeLeft * 2;
  const urgency = timeLeft <= 30;

  // ── COUNTDOWN SCREEN ──
  if (phase === 'countdown') {
    return (
      <div className="dc-page">
        <div className="dc-intro-card">
          <div className="dc-intro-icon">⚡</div>
          <h1 className="dc-intro-title">Daily Challenge</h1>
          <p className="dc-intro-desc">
            10 questions across all your subjects.<br />
            Answer as fast as you can — speed and accuracy both count!
          </p>
          <div className="dc-rules">
            <div className="dc-rule"><span className="dc-rule-icon">🎯</span><span>10 questions — Math, English, Physics, Chemistry &amp; History</span></div>
            <div className="dc-rule"><span className="dc-rule-icon">⏱</span><span>3-minute countdown timer</span></div>
            <div className="dc-rule"><span className="dc-rule-icon">🏆</span><span>Score = correct × 100 + time remaining × 2</span></div>
            <div className="dc-rule"><span className="dc-rule-icon">💾</span><span>Submit your name to hit the leaderboard</span></div>
          </div>
          <button className="dc-start-btn" onClick={startChallenge}>Start Challenge →</button>
        </div>
      </div>
    );
  }

  // ── PLAYING SCREEN ──
  if (phase === 'playing' && problems.length > 0) {
    const p = problems[current];
    const color = SUBJECT_COLORS[p.subject];
    return (
      <div className="dc-page">
        {/* Header bar */}
        <div className="dc-topbar">
          <div className="dc-progress-info">
            <span className="dc-q-count">{current + 1} / {problems.length}</span>
            <div className="dc-progress-track">
              <div className="dc-progress-fill" style={{ width: `${((current) / problems.length) * 100}%` }} />
            </div>
          </div>
          <div className={`dc-timer ${urgency ? 'dc-timer--urgent' : ''}`}>
            <span className="dc-timer-icon">⏱</span>
            {formatTime(timeLeft)}
          </div>
          <div className="dc-score-live">
            ✓ {results.filter(r => r.correct).length}
          </div>
        </div>

        {/* Timer bar */}
        <div className="dc-timer-bar">
          <div className="dc-timer-fill" style={{ width: `${100 - pct}%`, background: urgency ? '#EF4444' : '#7C3AED' }} />
        </div>

        {/* Question card */}
        <div className="dc-question-card" style={{ borderTopColor: color }}>
          <div className="dc-subject-tag" style={{ background: color + '18', color }}>
            {p.subject}
          </div>
          <p className="dc-question">{p.question}</p>
          <div className="dc-options">
            {p.options.map(opt => {
              let cls = 'dc-option';
              if (feedback !== null) {
                if (opt === p.answer) cls += ' dc-option--correct';
                else if (opt === selected) cls += ' dc-option--wrong';
                else cls += ' dc-option--dim';
              } else if (selected === opt) {
                cls += ' dc-option--selected';
              }
              return (
                <button key={opt} className={cls} onClick={() => handleAnswer(opt)} disabled={feedback !== null}>
                  {opt}
                </button>
              );
            })}
          </div>
          <button className="dc-skip" onClick={skipQuestion} disabled={feedback !== null}>Skip →</button>
        </div>
      </div>
    );
  }

  // ── FINISHED SCREEN ──
  if (phase === 'finished') {
    return (
      <div className="dc-page">
        <div className="dc-results-card">
          <div className="dc-results-top">
            <span className="dc-results-emoji">{correct >= 8 ? '🎉' : correct >= 5 ? '👍' : '💪'}</span>
            <div>
              <h2 className="dc-results-title">{correct >= 8 ? 'Excellent!' : correct >= 5 ? 'Good job!' : 'Keep going!'}</h2>
              <p className="dc-results-sub">{correct}/10 correct</p>
            </div>
            <div className="dc-final-score">
              <span className="dc-final-score-num">{finalScore}</span>
              <span className="dc-final-score-label">pts</span>
            </div>
          </div>

          <div className="dc-score-breakdown">
            <div className="dc-score-item">
              <span className="dc-score-val" style={{ color: '#7C3AED' }}>{correct * 100}</span>
              <span className="dc-score-key">accuracy pts<br/><small>({correct} × 100)</small></span>
            </div>
            <span className="dc-score-plus">+</span>
            <div className="dc-score-item">
              <span className="dc-score-val" style={{ color: '#F59E0B' }}>{timeLeft * 2}</span>
              <span className="dc-score-key">speed bonus<br/><small>({timeLeft}s × 2)</small></span>
            </div>
            <span className="dc-score-plus">=</span>
            <div className="dc-score-item">
              <span className="dc-score-val" style={{ color: '#10B981', fontSize: '2rem' }}>{finalScore}</span>
              <span className="dc-score-key">total score</span>
            </div>
          </div>

          {/* Answer review */}
          <div className="dc-review">
            {results.map((r, i) => (
              <div key={i} className={`dc-review-row ${r.correct ? 'dc-review-row--correct' : 'dc-review-row--wrong'}`}>
                <span className="dc-review-icon">{r.correct ? '✓' : '✗'}</span>
                <span className="dc-review-subject" style={{ color: SUBJECT_COLORS[r.problem.subject] }}>{r.problem.subject}</span>
                <span className="dc-review-q">{r.problem.question.slice(0, 60)}{r.problem.question.length > 60 ? '…' : ''}</span>
                {!r.correct && r.chose && <span className="dc-review-answer">→ {r.problem.answer}</span>}
              </div>
            ))}
          </div>

          {/* Submit modal inline */}
          {showModal && !submitted && (
            <div className="dc-submit-section">
              <p className="dc-submit-prompt">🏆 Submit your score to the leaderboard!</p>
              <div className="dc-submit-row">
                <input
                  className="dc-name-input"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && submitScore()}
                  maxLength={30}
                />
                <button className="dc-submit-btn" onClick={submitScore} disabled={submitting}>
                  {submitting ? 'Saving…' : 'Submit'}
                </button>
              </div>
              {submitError && <p className="dc-submit-error">{submitError}</p>}
            </div>
          )}
          {submitted && (
            <div className="dc-submitted-msg">
              ✅ Score saved! Check the <a href="/leaderboard">Leaderboard</a>.
            </div>
          )}

          <button className="dc-retry-btn" onClick={restart}>Play Again</button>
        </div>
      </div>
    );
  }

  return null;
}
