import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { pickRandomForSubject } from '../utils/allProblems';
import './MyCourses.css';

interface Course {
  id: string;
  name: string;
  subject: string;
  progress: number;
  level: number;
  xp: number;
  xpToNext: number;
  streak: number;
  color: string;
  icon: React.ReactNode;
}

interface AIQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

function dedupeOptions(q: AIQuestion): AIQuestion {
  const answerKey = q.answer.trim();
  const seen = new Set<string>([answerKey]);
  const unique: string[] = [q.answer];
  for (const o of q.options) {
    if (unique.length === 4) break;
    const key = o.trim();
    if (!seen.has(key)) { seen.add(key); unique.push(o); }
  }
  let salt = 1;
  while (unique.length < 4) {
    const filler = `Option ${String.fromCharCode(64 + unique.length + 1)} (alt ${salt++})`;
    if (!seen.has(filler)) { seen.add(filler); unique.push(filler); }
  }
  // hard cap at 4 then shuffle so the answer isn't always first
  const capped = unique.slice(0, 4);
  const shuffled = [...capped].sort(() => Math.random() - 0.5);
  return { ...q, options: shuffled };
}

// ── Icons ───────────────────────────────────────────────────────────────────
const Icon = ({ d }: { d: string }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const COURSES: Course[] = [
  { id: 'calculus', name: 'Calculus AB', subject: 'Calculus AB', progress: 65, level: 8, xp: 1250, xpToNext: 7750, streak: 12, color: '#8B5CF6',
    icon: <Icon d="M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zm4 4h8M8 10h4M8 14h4M8 18h4" /> },
  { id: 'precalc', name: 'Pre-Calculus', subject: 'Pre-Calculus', progress: 45, level: 6, xp: 890, xpToNext: 6110, streak: 5, color: '#EC4899',
    icon: <Icon d="M22 7L13.5 15.5 8.5 10.5 2 17M16 7h6v6" /> },
  { id: 'algebra2', name: 'Algebra II', subject: 'Algebra II', progress: 80, level: 10, xp: 1680, xpToNext: 9320, streak: 20, color: '#6366F1',
    icon: <Icon d="M3 3h18v18H3zM12 8v8M8 12h8" /> },
  { id: 'english', name: 'English Literature', subject: 'English Literature', progress: 55, level: 7, xp: 1100, xpToNext: 6900, streak: 8, color: '#3B82F6',
    icon: <Icon d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /> },
  { id: 'physics', name: 'Physics', subject: 'Physics', progress: 40, level: 5, xp: 720, xpToNext: 5280, streak: 3, color: '#14B8A6',
    icon: <Icon d="M12 2a10 10 0 100 20A10 10 0 0012 2zm0 0v20M2 12h20" /> },
  { id: 'chemistry', name: 'Chemistry', subject: 'Chemistry', progress: 30, level: 4, xp: 560, xpToNext: 4440, streak: 7, color: '#22C55E',
    icon: <Icon d="M9 3h6v7l4.5 7.5A2 2 0 0118 20H6a2 2 0 01-1.5-2.5L9 10V3zM6 3h12" /> },
  { id: 'history', name: 'World History', subject: 'World History', progress: 50, level: 6, xp: 950, xpToNext: 6050, streak: 4, color: '#F59E0B',
    icon: <Icon d="M12 2a10 10 0 100 20A10 10 0 0012 2zm0 0v20M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" /> },
];

export function MyCourses() {
  const navigate = useNavigate();
  const [practiceModal, setPracticeModal] = useState<Course | null>(null);
  const [aiQuestions, setAiQuestions] = useState<AIQuestion[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiError, setAiError] = useState('');
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [usingAI, setUsingAI] = useState(false);

  // Hard reset selection/feedback whenever the question changes so old "correct" highlights can't bleed across
  useEffect(() => {
    setSelected(null);
    setFeedback(null);
  }, [qIndex]);

  async function openPractice(course: Course) {
    const subject = course.subject.trim();
    setPracticeModal(course);
    setAiQuestions([]);
    setLoadingAI(true);
    setAiError('');
    setQIndex(0);
    setSelected(null);
    setFeedback(null);
    setScore(0);
    setDone(false);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, grade: 11, count: 10 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setAiQuestions((data.questions as AIQuestion[]).map(dedupeOptions));
      setUsingAI(true);
    } catch {
      const local = pickRandomForSubject(subject, 10);
      setAiQuestions(local.map(p => dedupeOptions({
        question: p.question,
        options: p.options,
        answer: p.answer,
        explanation: p.explanation,
      })));
      setUsingAI(false);
    } finally {
      setLoadingAI(false);
    }
  }

  function closeModal() {
    setPracticeModal(null);
    setAiQuestions([]);
    setDone(false);
  }

  function handleAnswer(opt: string) {
    if (feedback) return;
    setSelected(opt);
    const isCorrect = opt === aiQuestions[qIndex].answer;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setScore(s => s + 1);
    setTimeout(() => {
      if (qIndex + 1 >= aiQuestions.length) {
        setDone(true);
      } else {
        setQIndex(i => i + 1);
        setSelected(null);
        setFeedback(null);
      }
    }, 900);
  }

  const q = aiQuestions[qIndex];

  return (
    <div className="my-courses-page">
      <div className="welcome-header">
        <div>
          <h1 className="welcome-title">Welcome back! <span>👋</span></h1>
          <p className="welcome-sub">Choose a course to continue your learning journey</p>
        </div>
      </div>

      <div className="courses-grid">
        {COURSES.map(course => (
          <div key={course.id} className="course-card" onClick={() => openPractice(course)}>
            <div className="course-card-top">
              <div className="course-icon-wrap">{course.icon}</div>
              <div className="streak-pill">
                <span className="streak-lightning">⚡</span>
                <span>{course.streak} day</span>
              </div>
            </div>
            <div className="course-card-body">
              <h3 className="course-name">{course.name}</h3>
              <p className="course-subject">{course.subject.split(' ')[0]}</p>
              <div className="course-progress">
                <div className="progress-label-row">
                  <span className="progress-label">Progress</span>
                  <span className="progress-pct" style={{ color: course.color }}>{course.progress}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${course.progress}%`, background: course.color }} />
                </div>
              </div>
              <div className="course-card-footer">
                <div className="course-level">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                  <span>Level {course.level}</span>
                </div>
                <div className="course-xp">
                  <span className="xp-amount" style={{ color: course.color }}>{course.xp.toLocaleString()} XP</span>
                  <span className="xp-next">{course.xpToNext.toLocaleString()} to next</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="keep-learning-banner">
        <div className="banner-left">
          <span className="banner-stars">✦</span>
          <div>
            <p className="banner-title">Keep Learning!</p>
            <p className="banner-sub">Click any course above for an AI practice session, or try today's daily challenge</p>
          </div>
        </div>
        <div className="banner-actions">
          <button className="btn-outline" onClick={() => navigate('/daily-challenge')}>Daily Challenge</button>
          <button className="btn-filled" onClick={() => navigate('/tutorial')}>View Tutorials</button>
        </div>
      </div>

      {/* AI Practice Modal */}
      {practiceModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="practice-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header" style={{ borderColor: practiceModal.color }}>
              <div>
                <span className="modal-subject" style={{ color: practiceModal.color }}>
                  {usingAI ? '✦ Gemini AI' : '📚 Local Practice'}
                </span>
                <h2 className="modal-title">{practiceModal.name}</h2>
              </div>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>

            {loadingAI && (
              <div className="modal-loading">
                <div className="modal-spinner" style={{ borderTopColor: practiceModal.color }} />
                <p>Generating questions with Gemini AI…</p>
              </div>
            )}

            {aiError && (
              <div className="modal-error">
                <p>⚠️ {aiError}</p>
                <p className="modal-error-hint">Make sure your Gemini API key is set in <code>backend/.env</code> and the backend is running.</p>
                <button className="modal-retry-btn" onClick={() => openPractice(practiceModal)}>Retry</button>
              </div>
            )}

            {!loadingAI && !aiError && aiQuestions.length > 0 && !done && q && (
              <div className="modal-question-area" key={qIndex}>
                <div className="modal-progress">
                  <span className="modal-q-num">{qIndex + 1} / {aiQuestions.length}</span>
                  <div className="modal-prog-track">
                    <div className="modal-prog-fill" style={{ width: `${(qIndex / aiQuestions.length) * 100}%`, background: practiceModal.color }} />
                  </div>
                </div>
                <p className="modal-question">{q.question}</p>
                <div className="modal-options">
                  {q.options.map((opt, i) => {
                    let cls = 'modal-option';
                    if (feedback) {
                      if (opt === q.answer) cls += ' modal-option--correct';
                      else if (opt === selected) cls += ' modal-option--wrong';
                      else cls += ' modal-option--dim';
                    } else if (selected === opt) cls += ' modal-option--selected';
                    return (
                      <button key={`${qIndex}-${i}`} className={cls} onClick={() => handleAnswer(opt)} disabled={!!feedback}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {feedback && (
                  <div className={`modal-explanation ${feedback === 'correct' ? 'modal-explanation--correct' : 'modal-explanation--wrong'}`}>
                    <strong>{feedback === 'correct' ? '✓ Correct!' : '✗ Incorrect.'}</strong> {q.explanation}
                  </div>
                )}
              </div>
            )}

            {!loadingAI && !aiError && done && (
              <div className="modal-done">
                <div className="modal-done-emoji">{score >= 4 ? '🎉' : score >= 2 ? '👍' : '💪'}</div>
                <p className="modal-done-title">{score}/{aiQuestions.length} correct</p>
                <p className="modal-done-sub">{score >= 4 ? 'Great work on ' : 'Keep practicing '}{practiceModal.name}!</p>
                <div className="modal-done-actions">
                  <button className="btn-filled" style={{ background: practiceModal.color }} onClick={() => openPractice(practiceModal)}>
                    Try Again
                  </button>
                  <button className="btn-outline" onClick={closeModal}>Done</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
