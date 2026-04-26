import { useState, useEffect, useRef, useCallback } from 'react';
import './TypingTest.css';

const PASSAGES = [
  "Mathematics is the language in which God has written the universe. Every equation tells a story, every formula reveals a hidden truth about the world around us.",
  "The derivative measures how a function changes as its input changes. It is the instantaneous rate of change, the slope of the tangent line at any point on a curve.",
  "Prime numbers are the atoms of arithmetic. Every whole number can be broken down into prime factors, making them the building blocks of all mathematics.",
  "Geometry is the branch of mathematics concerned with the properties and relations of points, lines, surfaces, and solids in both two and three dimensions.",
  "Statistics allows us to make sense of data by summarizing, analyzing, and interpreting numerical information to draw meaningful conclusions about the world.",
];

export function TypingTest() {
  const [passage] = useState(() => PASSAGES[Math.floor(Math.random() * PASSAGES.length)]);
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [errors, setErrors] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [bestWpm, setBestWpm] = useState(() => Number(localStorage.getItem('mathrise_bestwpm') || '0'));

  const wpm = timeElapsed > 0 ? Math.round((typed.split(' ').length / (timeElapsed / 60))) : 0;
  const accuracy = typed.length > 0 ? Math.max(0, Math.round(((typed.length - errors) / typed.length) * 100)) : 100;

  const endTest = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setFinished(true);
    if (wpm > bestWpm) {
      setBestWpm(wpm);
      localStorage.setItem('mathrise_bestwpm', String(wpm));
    }
  }, [wpm, bestWpm]);

  useEffect(() => {
    if (started && !finished) {
      timerRef.current = setInterval(() => setTimeElapsed(t => t + 1), 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [started, finished]);

  useEffect(() => {
    if (typed === passage) endTest();
  }, [typed, passage, endTest]);

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    if (!started && value.length > 0) setStarted(true);
    if (finished) return;
    if (value.length > typed.length) {
      const newChar = value[value.length - 1];
      const expected = passage[value.length - 1];
      if (newChar !== expected) setErrors(prev => prev + 1);
    }
    setTyped(value);
  }

  function reset() {
    setTyped('');
    setStarted(false);
    setFinished(false);
    setTimeElapsed(0);
    setErrors(0);
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="typing-page">
      <div className="typing-header">
        <div>
          <h1 className="page-title">Typing Test</h1>
          <p className="page-subtitle">Improve your typing speed with math passages</p>
        </div>
        {bestWpm > 0 && (
          <div className="best-wpm-badge">
            <span className="best-label">Best</span>
            <span className="best-value">{bestWpm} WPM</span>
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-value" style={{ color: '#7C3AED' }}>{wpm}</span>
          <span className="stat-label">WPM</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: '#10B981' }}>{accuracy}%</span>
          <span className="stat-label">Accuracy</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: '#F59E0B' }}>{formatTime(timeElapsed)}</span>
          <span className="stat-label">Time</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: '#EF4444' }}>{errors}</span>
          <span className="stat-label">Errors</span>
        </div>
      </div>

      {/* Passage display */}
      <div className="passage-card" onClick={() => inputRef.current?.focus()}>
        <div className="passage-text">
          {passage.split('').map((char, i) => {
            let cls = 'char-pending';
            if (i < typed.length) {
              cls = typed[i] === char ? 'char-correct' : 'char-wrong';
            } else if (i === typed.length) {
              cls = 'char-cursor';
            }
            return <span key={i} className={cls}>{char}</span>;
          })}
        </div>
        {!started && (
          <p className="start-hint">Click here and start typing...</p>
        )}
      </div>

      <input
        ref={inputRef}
        className="typing-input"
        value={typed}
        onChange={handleInput}
        disabled={finished}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Typing input"
      />

      {finished && (
        <div className="results-card">
          <div className="results-header">
            <span className="results-emoji">🎉</span>
            <div>
              <p className="results-title">Test Complete!</p>
              <p className="results-sub">
                {wpm >= 60 ? 'Excellent speed! You\'re blazing fast.' : wpm >= 40 ? 'Good job! Keep practicing.' : 'Keep at it — you\'re improving!'}
              </p>
            </div>
          </div>
          <div className="results-stats">
            <div className="result-stat">
              <span className="rs-value" style={{ color: '#7C3AED' }}>{wpm}</span>
              <span className="rs-label">WPM</span>
            </div>
            <div className="result-stat">
              <span className="rs-value" style={{ color: '#10B981' }}>{accuracy}%</span>
              <span className="rs-label">Accuracy</span>
            </div>
            <div className="result-stat">
              <span className="rs-value" style={{ color: '#F59E0B' }}>{formatTime(timeElapsed)}</span>
              <span className="rs-label">Time</span>
            </div>
            {wpm >= bestWpm && bestWpm > 0 && (
              <div className="new-best">🏆 New best!</div>
            )}
          </div>
          <button className="btn-retry" onClick={reset}>Try Again</button>
        </div>
      )}

      {!finished && started && (
        <div className="typing-controls">
          <button className="btn-reset" onClick={reset}>Reset</button>
        </div>
      )}
    </div>
  );
}
