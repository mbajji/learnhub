import { useState, useEffect, useRef, useCallback } from 'react';
import './TypingTest.css';

const PASSAGES = [
  "Mathematics is often described as the language of the universe because it allows us to express patterns and relationships precisely. Equations model real-world behavior, from motion to growth. Learning math builds logical thinking and problem-solving skills useful in science and everyday life.",

  "The derivative measures how a function changes at a specific point. It represents the instantaneous rate of change and is the slope of the tangent line to a curve. Derivatives are essential in physics, engineering, and optimization problems.",

  "Prime numbers are integers greater than one that are divisible only by one and themselves. Every number can be factored into primes, making them the building blocks of arithmetic. They are also critical in cryptography and computer security.",

  "Geometry studies shapes, sizes, and spatial relationships. It includes concepts such as angles, triangles, and circles. Geometry is used in architecture, engineering, and computer graphics to design and understand structures.",

  "Statistics helps us analyze and interpret data. Measures like mean, median, and standard deviation summarize information. It allows us to make predictions and informed decisions in fields like medicine and business.",

  "Physics seeks to understand the laws that govern the universe. It explains motion, forces, energy, and matter. These principles help us build technologies like engines, electronics, and communication systems.",

  "Newton’s laws of motion describe how objects move. The first law explains inertia, the second connects force and acceleration, and the third describes action and reaction. Together, they form the basis of classical mechanics.",

  "Energy cannot be created or destroyed, only transformed. This is known as the law of conservation of energy. It applies to all systems, from simple machines to complex ecosystems.",

  "Waves transfer energy without transporting matter permanently. They include sound waves, light waves, and water waves. Properties like frequency and amplitude determine their behavior.",

  "Electricity is the flow of electric charge, usually through conductors. It powers devices and systems through circuits. Concepts like voltage, current, and resistance describe how electricity behaves.",

  "Chemistry studies matter and the changes it undergoes. It explains how substances interact and transform. Chemical reactions are essential to processes like cooking, digestion, and manufacturing.",

  "Atoms are the smallest units of matter that retain the properties of elements. They consist of protons, neutrons, and electrons. Atoms combine to form molecules through chemical bonds.",

  "Chemical reactions involve breaking and forming bonds between atoms. These reactions can release or absorb energy. Balancing equations ensures matter is conserved.",

  "The periodic table organizes elements based on atomic number and properties. Elements in the same group behave similarly. This helps scientists predict reactions and properties.",

  "Acids and bases are substances with distinct chemical properties. Acids release hydrogen ions, while bases accept them. The pH scale measures their strength.",

  "Biology studies living organisms and their interactions. It covers everything from cells to ecosystems. Understanding biology helps explain life processes and evolution.",

  "Cells are the basic units of life. They perform functions like energy production and reproduction. There are different types of cells, including prokaryotic and eukaryotic cells.",

  "Photosynthesis allows plants to convert sunlight into energy. It uses carbon dioxide and water to produce glucose and oxygen. This process supports most life on Earth.",

  "Genetics studies how traits are inherited. DNA carries genetic information passed from parents to offspring. Mutations and variation drive evolution.",

  "Evolution explains how species change over time. Natural selection favors traits that improve survival. This leads to adaptation in changing environments.",

  "English studies language, communication, and literature. It helps us express ideas clearly and understand others. Strong language skills are essential in all careers.",

  "Literature reflects human experiences and cultures. Stories, poems, and plays explore emotions and ideas. Analyzing literature builds critical thinking.",

  "Grammar provides the structure of language. It ensures clarity and proper communication. Understanding grammar improves both writing and speaking skills.",

  "Figurative language uses creative comparisons like metaphors and similes. It enhances writing by adding depth and imagery. This makes communication more engaging.",

  "Text analysis involves examining writing to uncover meaning. Readers identify themes, tone, and purpose. This skill is important for academic success.",

  "History studies past events to understand change over time. It helps explain how societies develop. Learning history provides context for current events.",

  "Ancient civilizations like Egypt and Mesopotamia developed early systems of writing and government. Their innovations influenced modern society. Studying them reveals the origins of culture and technology.",

  "The Industrial Revolution transformed economies from agriculture to industry. It introduced machines and mass production. This led to urbanization and technological advancement.",

  "World War II was a global conflict that reshaped international relations. It led to the creation of organizations like the United Nations. The war had lasting political and social impacts.",

  "Economics studies how resources are allocated. It focuses on supply, demand, and scarcity. Understanding economics helps explain market behavior and financial decisions.",

  "Supply and demand determine prices in a market. When demand increases and supply is limited, prices rise. This concept is central to economic systems.",

  "Microeconomics studies individual decision-making by consumers and firms. It examines how people respond to incentives. This helps explain everyday economic choices.",

  "Macroeconomics looks at the economy as a whole. It studies inflation, unemployment, and economic growth. Governments use these concepts to guide policy.",

  "Computer science studies computation and algorithms. It involves designing efficient solutions to problems. Programming languages allow us to implement these solutions.",

  "Algorithms are step-by-step procedures for solving problems. Efficient algorithms save time and resources. They are essential in software development and data processing.",

  "Data structures organize and store data efficiently. Examples include arrays, stacks, and trees. Choosing the right structure improves performance.",

  "Artificial intelligence focuses on creating systems that can learn and make decisions. Machine learning allows computers to improve from data. AI is used in applications like recommendation systems and self-driving cars.",

  "Cybersecurity protects systems and data from attacks. It involves encryption, authentication, and secure design. As technology grows, security becomes increasingly important."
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
