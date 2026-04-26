import { useState } from 'react';
import './Tutorial.css';

interface Lesson {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  color: string;
  icon: string;
  sections: Section[];
  videoUrl?: string;
}

const ytSearch = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent('khan academy ' + q)}`;

interface Section {
  heading: string;
  content: string;
  example?: { problem: string; steps: string[]; answer: string };
}

const LESSONS: Lesson[] = [
  {
    id: 'linear-eq',
    title: 'Solving Linear Equations',
    category: 'Algebra',
    difficulty: 'Beginner',
    duration: '8 min',
    color: '#6366F1',
    icon: '📐',
    videoUrl: ytSearch('solving linear equations'),
    sections: [
      {
        heading: 'What is a Linear Equation?',
        content: 'A linear equation is an equation where the variable (usually x) has an exponent of 1. The graph of a linear equation is always a straight line. The standard form is: ax + b = c, where a, b, and c are numbers.',
      },
      {
        heading: 'Goal: Isolate the Variable',
        content: 'To solve for x, we want to get x alone on one side. We do this by performing the same operation on both sides of the equation. Think of the equation as a balanced scale — whatever you do to one side, you must do to the other.',
      },
      {
        heading: 'Worked Example',
        content: 'Let\'s solve 3x + 5 = 20 step by step.',
        example: {
          problem: '3x + 5 = 20',
          steps: [
            'Subtract 5 from both sides: 3x + 5 − 5 = 20 − 5 → 3x = 15',
            'Divide both sides by 3: 3x ÷ 3 = 15 ÷ 3 → x = 5',
            'Check: 3(5) + 5 = 15 + 5 = 20 ✓',
          ],
          answer: 'x = 5',
        },
      },
      {
        heading: 'Key Rules to Remember',
        content: '1. Addition/Subtraction: Move constants to the opposite side by adding/subtracting.\n2. Multiplication/Division: Remove coefficients by dividing both sides.\n3. Always check your answer by plugging it back in.\n4. Negative coefficients: divide by the negative number (e.g., -2x = 6 → x = -3).',
      },
    ],
  },
  {
    id: 'quadratics',
    title: 'Quadratic Equations',
    category: 'Algebra',
    difficulty: 'Intermediate',
    duration: '12 min',
    color: '#6366F1',
    icon: '⬆️',
    videoUrl: ytSearch('quadratic formula explained'),
    sections: [
      {
        heading: 'The Standard Form',
        content: 'A quadratic equation has the form ax² + bx + c = 0, where a ≠ 0. The graph is a parabola. Quadratics can have 0, 1, or 2 real solutions.',
      },
      {
        heading: 'The Quadratic Formula',
        content: 'For any quadratic ax² + bx + c = 0, the solutions are:\nx = (−b ± √(b² − 4ac)) / 2a\n\nThe expression b² − 4ac is called the discriminant (Δ):\n• Δ > 0: two distinct real roots\n• Δ = 0: one repeated real root\n• Δ < 0: no real roots (complex roots)',
        example: {
          problem: 'x² − 5x + 6 = 0',
          steps: [
            'Identify: a=1, b=−5, c=6',
            'Discriminant: (−5)² − 4(1)(6) = 25 − 24 = 1',
            'x = (5 ± √1) / 2 = (5 ± 1) / 2',
            'x₁ = (5+1)/2 = 3 and x₂ = (5−1)/2 = 2',
          ],
          answer: 'x = 3 or x = 2',
        },
      },
      {
        heading: 'Factoring Method',
        content: 'When the discriminant is a perfect square, you can often factor instead:\nx² − 5x + 6 = (x − 3)(x − 2) = 0\nSo x = 3 or x = 2.\n\nTo factor ax² + bx + c, find two numbers that multiply to a·c and add to b.',
      },
    ],
  },
  {
    id: 'pythagorean',
    title: 'Pythagorean Theorem',
    category: 'Geometry',
    difficulty: 'Beginner',
    duration: '6 min',
    color: '#10B981',
    icon: '📐',
    videoUrl: ytSearch('pythagorean theorem'),
    sections: [
      {
        heading: 'The Theorem',
        content: 'In a right triangle, the square of the hypotenuse (the side opposite the right angle) equals the sum of the squares of the other two sides (legs).\n\nFormula: a² + b² = c²\nwhere c is the hypotenuse and a, b are the legs.',
      },
      {
        heading: 'Finding the Hypotenuse',
        content: 'Given legs a and b, solve for the hypotenuse c:\nc = √(a² + b²)',
        example: {
          problem: 'A right triangle has legs 3 and 4. Find the hypotenuse.',
          steps: ['c² = 3² + 4²', 'c² = 9 + 16 = 25', 'c = √25 = 5'],
          answer: 'c = 5',
        },
      },
      {
        heading: 'Pythagorean Triples',
        content: 'Some famous integer triples satisfying a² + b² = c²:\n• 3, 4, 5\n• 5, 12, 13\n• 8, 15, 17\n• 7, 24, 25\n\nAny multiple of these is also a triple (e.g., 6, 8, 10).',
      },
    ],
  },
  {
    id: 'trig-basics',
    title: 'Trigonometry Basics',
    category: 'Trigonometry',
    difficulty: 'Intermediate',
    duration: '10 min',
    color: '#F59E0B',
    icon: '📊',
    videoUrl: ytSearch('trigonometry sin cos tan'),
    sections: [
      {
        heading: 'SOH-CAH-TOA',
        content: 'In a right triangle with angle θ:\n• sin(θ) = Opposite / Hypotenuse\n• cos(θ) = Adjacent / Hypotenuse\n• tan(θ) = Opposite / Adjacent\n\nMemory trick: SOH-CAH-TOA!',
      },
      {
        heading: 'Special Angles',
        content: 'Memorize these values:\n\n| θ    | sin θ    | cos θ    | tan θ    |\n|------|----------|----------|----------|\n| 0°   | 0        | 1        | 0        |\n| 30°  | 1/2      | √3/2     | 1/√3     |\n| 45°  | √2/2     | √2/2     | 1        |\n| 60°  | √3/2     | 1/2      | √3       |\n| 90°  | 1        | 0        | undefined|',
        example: {
          problem: 'Find the unknown side: hypotenuse = 10, angle = 30°, find opposite side.',
          steps: ['sin(30°) = opposite / hypotenuse', 'sin(30°) = 0.5', '0.5 = opposite / 10', 'opposite = 5'],
          answer: 'opposite = 5',
        },
      },
      {
        heading: 'The Unit Circle',
        content: 'The unit circle (radius = 1) is centered at the origin. For any angle θ:\n• x-coordinate = cos(θ)\n• y-coordinate = sin(θ)\n\nAngles go counterclockwise from the positive x-axis.',
      },
    ],
  },
  {
    id: 'derivatives',
    title: 'Introduction to Derivatives',
    category: 'Calculus',
    difficulty: 'Advanced',
    duration: '15 min',
    color: '#EF4444',
    icon: '📈',
    videoUrl: ytSearch('introduction to derivatives'),
    sections: [
      {
        heading: 'What is a Derivative?',
        content: 'The derivative of a function f(x) represents the instantaneous rate of change (slope) at any point. It tells us how fast the function is changing.\n\nNotation: f\'(x), dy/dx, or Df(x)',
      },
      {
        heading: 'The Power Rule',
        content: 'The most important basic rule:\nd/dx[xⁿ] = nxⁿ⁻¹\n\nFor a constant coefficient:\nd/dx[axⁿ] = a·n·xⁿ⁻¹',
        example: {
          problem: 'Find f\'(x) for f(x) = 4x³ − 2x² + 7x − 5',
          steps: [
            'd/dx[4x³] = 4·3·x² = 12x²',
            'd/dx[−2x²] = −2·2·x = −4x',
            'd/dx[7x] = 7',
            'd/dx[−5] = 0 (constants vanish)',
          ],
          answer: "f'(x) = 12x² − 4x + 7",
        },
      },
      {
        heading: 'Common Derivatives',
        content: '• d/dx[c] = 0 (constant)\n• d/dx[x] = 1\n• d/dx[xⁿ] = nxⁿ⁻¹\n• d/dx[eˣ] = eˣ\n• d/dx[ln x] = 1/x\n• d/dx[sin x] = cos x\n• d/dx[cos x] = −sin x',
      },
    ],
  },
  {
    id: 'statistics',
    title: 'Mean, Median & Mode',
    category: 'Statistics',
    difficulty: 'Beginner',
    duration: '7 min',
    color: '#8B5CF6',
    icon: '📊',
    videoUrl: ytSearch('mean median mode statistics'),
    sections: [
      {
        heading: 'Measures of Central Tendency',
        content: 'These three statistics describe the "center" of a data set in different ways. Each has its strengths depending on the data.',
      },
      {
        heading: 'Mean (Average)',
        content: 'The mean is the sum of all values divided by the count:\nMean = Σxᵢ / n\n\nBest for: symmetric data without outliers.',
        example: {
          problem: 'Find the mean of: 4, 8, 6, 5, 3, 2, 8, 9, 2, 5',
          steps: ['Sum = 4+8+6+5+3+2+8+9+2+5 = 52', 'Count = 10', 'Mean = 52 ÷ 10 = 5.2'],
          answer: 'Mean = 5.2',
        },
      },
      {
        heading: 'Median',
        content: 'The median is the middle value when data is sorted. If there are two middle values, take their average.\nBest for: skewed data or data with outliers.',
      },
      {
        heading: 'Mode',
        content: 'The mode is the value that appears most often. A data set can have no mode, one mode, or multiple modes.\nBest for: categorical data or finding the most common value.',
      },
    ],
  },

  // ─── ENGLISH LITERATURE ────────────────────────────────────────────────────
  {
    id: 'literary-devices',
    title: 'Literary Devices Explained',
    category: 'English Literature',
    difficulty: 'Beginner',
    duration: '9 min',
    color: '#3B82F6',
    icon: '📖',
    videoUrl: ytSearch('literary devices metaphor simile personification'),
    sections: [
      {
        heading: 'Why Literary Devices Matter',
        content: 'Authors use literary devices to create vivid imagery, deepen meaning, and engage the reader. Recognizing them helps you analyze texts and write more powerfully yourself.',
      },
      {
        heading: 'Common Devices',
        content: '• Metaphor — A direct comparison ("Time is a thief").\n• Simile — Comparison using "like" or "as" ("brave as a lion").\n• Personification — Giving human traits to non-human things ("the wind whispered").\n• Hyperbole — Exaggeration for effect ("I\'ve told you a million times").\n• Alliteration — Repeated initial consonant sounds ("Peter Piper picked").\n• Onomatopoeia — Words that sound like what they mean ("buzz", "crash").',
      },
      {
        heading: 'Spotting Them in Practice',
        content: 'Look at "The fog comes on little cat feet" by Carl Sandburg. The fog is given cat-like qualities — that\'s personification. Identifying these devices is the first step to deeper literary analysis.',
      },
    ],
  },
  {
    id: 'essay-writing',
    title: 'Essay Writing Fundamentals',
    category: 'English Literature',
    difficulty: 'Intermediate',
    duration: '11 min',
    color: '#3B82F6',
    icon: '✍️',
    videoUrl: ytSearch('how to write an essay introduction thesis'),
    sections: [
      {
        heading: 'The Five-Paragraph Structure',
        content: '1. Introduction — Hook + thesis statement.\n2-4. Body paragraphs — Each makes one main point with evidence.\n5. Conclusion — Restate thesis, summarize, end with insight.',
      },
      {
        heading: 'Writing a Strong Thesis',
        content: 'A thesis is the central argument of your essay. It should be:\n• Specific (not vague)\n• Arguable (not a fact)\n• Focused (one main idea)\n\nWeak: "Shakespeare wrote great plays."\nStrong: "In Hamlet, Shakespeare uses the play-within-a-play to expose the corrupting power of guilt."',
      },
      {
        heading: 'PEEL Paragraphs',
        content: 'Each body paragraph should follow PEEL:\n• Point — State your claim.\n• Evidence — Quote or cite the text.\n• Explain — How does the evidence support the claim?\n• Link — Connect back to the thesis.',
      },
    ],
  },
  {
    id: 'reading-analysis',
    title: 'Reading & Analyzing Texts',
    category: 'English Literature',
    difficulty: 'Beginner',
    duration: '8 min',
    color: '#3B82F6',
    icon: '🔍',
    videoUrl: ytSearch('reading comprehension analysis strategies'),
    sections: [
      {
        heading: 'Active Reading',
        content: 'Don\'t just read passively. Annotate, ask questions, and make predictions. Mark passages that surprise you, confuse you, or feel important.',
      },
      {
        heading: 'SOAPSTone Method',
        content: '• Speaker — Who is telling the story?\n• Occasion — What\'s the context?\n• Audience — Who is it for?\n• Purpose — Why was it written?\n• Subject — What is it about?\n• Tone — What\'s the attitude?\n\nApplying SOAPSTone to any text gives you a complete analytical foundation.',
      },
    ],
  },

  // ─── PHYSICS ───────────────────────────────────────────────────────────────
  {
    id: 'newtons-laws',
    title: "Newton's Three Laws of Motion",
    category: 'Physics',
    difficulty: 'Beginner',
    duration: '10 min',
    color: '#14B8A6',
    icon: '🚀',
    videoUrl: ytSearch("newton's laws of motion explained"),
    sections: [
      {
        heading: 'First Law: Inertia',
        content: 'An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted on by a net external force.\n\nExample: A book on a table doesn\'t move until pushed.',
      },
      {
        heading: 'Second Law: F = ma',
        content: 'The acceleration of an object is directly proportional to the net force applied and inversely proportional to its mass.\n\nFormula: F = m × a',
        example: {
          problem: 'A 5 kg box accelerates at 2 m/s². What is the net force?',
          steps: ['F = m × a', 'F = 5 × 2', 'F = 10 N'],
          answer: 'F = 10 Newtons',
        },
      },
      {
        heading: 'Third Law: Action–Reaction',
        content: 'For every action, there is an equal and opposite reaction. When you push a wall, the wall pushes back on you with the same force.\n\nThis is why rockets work — exhaust gases pushed down create an equal force pushing the rocket up.',
      },
    ],
  },
  {
    id: 'energy-work',
    title: 'Energy & Work',
    category: 'Physics',
    difficulty: 'Intermediate',
    duration: '12 min',
    color: '#14B8A6',
    icon: '⚡',
    videoUrl: ytSearch('kinetic potential energy work physics'),
    sections: [
      {
        heading: 'Kinetic & Potential Energy',
        content: 'Kinetic energy (KE) is the energy of motion: KE = ½mv²\nPotential energy (PE) is stored energy due to position: PE = mgh\n\nThe sum (KE + PE) is conserved in a closed system.',
        example: {
          problem: 'A 2 kg ball is dropped from 10 m. Find PE at the top. (g = 10 m/s²)',
          steps: ['PE = m × g × h', 'PE = 2 × 10 × 10', 'PE = 200 J'],
          answer: 'PE = 200 Joules',
        },
      },
      {
        heading: 'Work Done by a Force',
        content: 'Work = Force × distance (when force and motion are in the same direction).\nW = F × d\n\nUnits: Joules (J). 1 Joule = 1 Newton × 1 meter.',
      },
      {
        heading: 'Conservation of Energy',
        content: 'Energy cannot be created or destroyed — only transformed. As a roller coaster falls, PE converts to KE; at the bottom, KE is highest. Friction can convert mechanical energy to heat.',
      },
    ],
  },

  // ─── CHEMISTRY ─────────────────────────────────────────────────────────────
  {
    id: 'periodic-table',
    title: 'The Periodic Table',
    category: 'Chemistry',
    difficulty: 'Beginner',
    duration: '9 min',
    color: '#22C55E',
    icon: '🧪',
    videoUrl: ytSearch('periodic table elements explained'),
    sections: [
      {
        heading: 'How Elements Are Organized',
        content: 'Elements are arranged by atomic number (number of protons). Rows are called periods, columns are called groups. Elements in the same group have similar chemical properties.',
      },
      {
        heading: 'Key Groups',
        content: '• Group 1 — Alkali metals (Li, Na, K) — very reactive.\n• Group 2 — Alkaline earth metals (Mg, Ca).\n• Group 17 — Halogens (F, Cl, Br) — reactive nonmetals.\n• Group 18 — Noble gases (He, Ne, Ar) — almost inert.',
      },
      {
        heading: 'Reading the Box',
        content: 'Each element box typically shows:\n• Atomic number (top) — number of protons\n• Symbol (large letters)\n• Atomic mass (bottom) — average mass of isotopes\n\nExample: Carbon → 6 / C / 12.01',
      },
    ],
  },
  {
    id: 'chemical-bonds',
    title: 'Ionic vs Covalent Bonds',
    category: 'Chemistry',
    difficulty: 'Intermediate',
    duration: '10 min',
    color: '#22C55E',
    icon: '🔗',
    videoUrl: ytSearch('ionic vs covalent bonds chemistry'),
    sections: [
      {
        heading: 'Why Atoms Bond',
        content: 'Atoms bond to achieve a stable electron configuration — usually a full outer shell (8 electrons, the "octet rule"). They do this by either transferring or sharing electrons.',
      },
      {
        heading: 'Ionic Bonds',
        content: 'Form between a metal and a nonmetal. The metal loses electrons (becomes a positive cation), and the nonmetal gains them (becomes a negative anion). Opposite charges attract.\n\nExample: Na (loses 1 e⁻) + Cl (gains 1 e⁻) → NaCl (table salt).',
      },
      {
        heading: 'Covalent Bonds',
        content: 'Form between two nonmetals. Atoms share electrons.\n\nExample: H + H → H₂ (each shares 1 e⁻).\n\nCovalent compounds tend to have lower melting points and don\'t conduct electricity in solution.',
      },
    ],
  },
  {
    id: 'acids-bases',
    title: 'Acids, Bases & pH',
    category: 'Chemistry',
    difficulty: 'Beginner',
    duration: '7 min',
    color: '#22C55E',
    icon: '⚗️',
    videoUrl: ytSearch('acids bases pH scale chemistry'),
    sections: [
      {
        heading: 'The pH Scale',
        content: 'pH measures how acidic or basic a solution is, on a scale from 0–14:\n• pH < 7 → acidic (lemon juice ~2)\n• pH = 7 → neutral (pure water)\n• pH > 7 → basic/alkaline (bleach ~13)\n\nEach unit is a 10× difference in H⁺ concentration.',
      },
      {
        heading: 'Acids and Bases Defined',
        content: '• Acid (Brønsted-Lowry): donates H⁺ (proton).\n• Base: accepts H⁺.\n\nStrong acids (HCl, H₂SO₄) fully ionize. Weak acids (acetic acid in vinegar) only partially ionize.',
      },
      {
        heading: 'Neutralization',
        content: 'Acid + Base → Salt + Water\nExample: HCl + NaOH → NaCl + H₂O\n\nThis is why antacids relieve heartburn — the base neutralizes excess stomach acid.',
      },
    ],
  },

  // ─── WORLD HISTORY ─────────────────────────────────────────────────────────
  {
    id: 'world-war-2',
    title: 'World War II Overview',
    category: 'World History',
    difficulty: 'Intermediate',
    duration: '14 min',
    color: '#F59E0B',
    icon: '🌍',
    videoUrl: ytSearch('world war 2 overview crash course'),
    sections: [
      {
        heading: 'Causes',
        content: 'WWII (1939–1945) had several major causes:\n• Treaty of Versailles humiliated Germany after WWI.\n• Great Depression destabilized economies.\n• Rise of fascism (Hitler, Mussolini) and militarism in Japan.\n• Failure of appeasement to stop Nazi expansion.',
      },
      {
        heading: 'Key Turning Points',
        content: '• 1939 — Germany invades Poland; war begins.\n• 1941 — Pearl Harbor brings the US into the war.\n• 1942 — Battle of Midway turns the Pacific tide.\n• 1944 — D-Day Normandy invasion.\n• 1945 — Germany surrenders (May); Japan surrenders (September) after atomic bombs.',
      },
      {
        heading: 'Aftermath',
        content: 'Over 70 million people died, including 6 million Jews in the Holocaust. The war led to the formation of the UN, the start of the Cold War, decolonization of Asia and Africa, and the nuclear age.',
      },
    ],
  },
  {
    id: 'cold-war',
    title: 'The Cold War',
    category: 'World History',
    difficulty: 'Intermediate',
    duration: '12 min',
    color: '#F59E0B',
    icon: '🧊',
    videoUrl: ytSearch('cold war explained crash course'),
    sections: [
      {
        heading: 'What Was It?',
        content: 'The Cold War (1947–1991) was a geopolitical and ideological standoff between the United States (capitalism, democracy) and the Soviet Union (communism). It was "cold" because the two superpowers never fought directly — but they competed through proxy wars, espionage, and the arms race.',
      },
      {
        heading: 'Major Events',
        content: '• 1949 — NATO formed (US-led alliance).\n• 1955 — Warsaw Pact formed (Soviet-led).\n• 1961 — Berlin Wall built.\n• 1962 — Cuban Missile Crisis (closest the world came to nuclear war).\n• 1969 — US lands on the moon, winning the space race.\n• 1989 — Berlin Wall falls.\n• 1991 — Soviet Union dissolves.',
      },
      {
        heading: 'Legacy',
        content: 'The Cold War shaped global politics, technology (the internet originated from US defense research), and culture for decades. Many ongoing tensions trace back to Cold War-era alliances and conflicts.',
      },
    ],
  },
  {
    id: 'ancient-civilizations',
    title: 'Ancient Civilizations',
    category: 'World History',
    difficulty: 'Beginner',
    duration: '10 min',
    color: '#F59E0B',
    icon: '🏛️',
    videoUrl: ytSearch('ancient civilizations egypt mesopotamia rome'),
    sections: [
      {
        heading: 'Mesopotamia (~3500 BCE)',
        content: 'Often called the "cradle of civilization." Located between the Tigris and Euphrates rivers (modern Iraq). Sumerians invented cuneiform writing, the wheel, and the first cities (e.g., Ur).',
      },
      {
        heading: 'Ancient Egypt (~3100 BCE)',
        content: 'Centered on the Nile River. Famous for pharaohs, hieroglyphics, mummification, and the pyramids — the Great Pyramid of Giza is one of the Seven Wonders of the Ancient World.',
      },
      {
        heading: 'Greece & Rome',
        content: 'Greece (~800 BCE) gave us democracy (Athens), philosophy (Socrates, Plato, Aristotle), and the Olympics. Rome (~753 BCE–476 CE) built an empire that shaped law, engineering (aqueducts, roads), and Latin-based languages.',
      },
    ],
  },
];

const DIFFICULTY_COLORS = {
  Beginner: '#10B981',
  Intermediate: '#F59E0B',
  Advanced: '#EF4444',
};

export function Tutorial() {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeSection, setActiveSection] = useState(0);
  const [completed, setCompleted] = useState<Set<string>>(() => {
    return new Set(JSON.parse(localStorage.getItem('learnhub_completed_v2') || '[]'));
  });
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(LESSONS.map(l => l.category)))];

  const filtered = categoryFilter === 'All'
    ? LESSONS
    : LESSONS.filter(l => l.category === categoryFilter);

  function openLesson(lesson: Lesson) {
    setActiveLesson(lesson);
    setActiveSection(0);
  }

  function markComplete(id: string) {
    const next = new Set(completed);
    next.add(id);
    setCompleted(next);
    localStorage.setItem('learnhub_completed_v2', JSON.stringify([...next]));
  }

  if (activeLesson) {
    const section = activeLesson.sections[activeSection];
    const isLast = activeSection === activeLesson.sections.length - 1;
    const isDone = completed.has(activeLesson.id);
    return (
      <div className="tutorial-page">
        <button className="back-btn" onClick={() => setActiveLesson(null)}>← Back to Lessons</button>

        <div className="lesson-view">
          <div className="lesson-view-header" style={{ borderColor: activeLesson.color }}>
            <span className="lesson-view-icon">{activeLesson.icon}</span>
            <div>
              <span className="lesson-view-category" style={{ color: activeLesson.color }}>
                {activeLesson.category}
              </span>
              <h2 className="lesson-view-title">{activeLesson.title}</h2>
            </div>
            {isDone && <span className="done-badge">✅ Completed</span>}
          </div>

          {activeLesson.videoUrl && (
            <a
              className="watch-video-btn"
              href={activeLesson.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: activeLesson.color }}
            >
              ▶ Watch related videos on YouTube
            </a>
          )}

          <div className="section-progress">
            {activeLesson.sections.map((_, i) => (
              <button
                key={i}
                className={`section-dot ${i === activeSection ? 'section-dot--active' : i < activeSection ? 'section-dot--done' : ''}`}
                onClick={() => setActiveSection(i)}
              />
            ))}
            <span className="section-progress-text">
              {activeSection + 1} / {activeLesson.sections.length}
            </span>
          </div>

          <div className="section-content">
            <h3 className="section-heading">{section.heading}</h3>
            <p className="section-text">{section.content}</p>

            {section.example && (
              <div className="example-box">
                <p className="example-label">Example</p>
                <p className="example-problem">{section.example.problem}</p>
                <div className="example-steps">
                  {section.example.steps.map((step, i) => (
                    <div key={i} className="step">
                      <span className="step-num">{i + 1}</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
                <div className="example-answer">
                  <span className="answer-label">Answer:</span>
                  <span className="answer-value">{section.example.answer}</span>
                </div>
              </div>
            )}
          </div>

          <div className="lesson-nav">
            <button
              className="lesson-nav-btn lesson-nav-btn--prev"
              onClick={() => setActiveSection(s => s - 1)}
              disabled={activeSection === 0}
            >
              ← Previous
            </button>
            {isLast ? (
              <button
                className="lesson-nav-btn lesson-nav-btn--complete"
                onClick={() => { markComplete(activeLesson.id); setActiveLesson(null); }}
              >
                {isDone ? '✓ Review Done' : '🎉 Mark Complete'}
              </button>
            ) : (
              <button
                className="lesson-nav-btn lesson-nav-btn--next"
                onClick={() => setActiveSection(s => s + 1)}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tutorial-page">
      <div className="tutorial-header">
        <div>
          <h1 className="page-title">Tutorials</h1>
          <p className="page-subtitle">{completed.size}/{LESSONS.length} lessons completed</p>
        </div>
        <div className="tutorial-progress-ring">
          <svg width="64" height="64" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
            <circle
              cx="32" cy="32" r="26"
              fill="none"
              stroke="#7C3AED"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 26}`}
              strokeDashoffset={`${2 * Math.PI * 26 * (1 - completed.size / LESSONS.length)}`}
              transform="rotate(-90 32 32)"
            />
            <text x="32" y="37" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
              {Math.round((completed.size / LESSONS.length) * 100)}%
            </text>
          </svg>
        </div>
      </div>

      <div className="category-filter">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${categoryFilter === cat ? 'filter-btn--active' : ''}`}
            onClick={() => setCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="lessons-grid">
        {filtered.map(lesson => (
          <div
            key={lesson.id}
            className={`lesson-card ${completed.has(lesson.id) ? 'lesson-card--done' : ''}`}
            onClick={() => openLesson(lesson)}
          >
            <div className="lesson-card-top" style={{ background: lesson.color + '18', borderColor: lesson.color + '40' }}>
              <span className="lesson-icon">{lesson.icon}</span>
              {lesson.videoUrl && <span className="video-badge" title="Includes video">▶</span>}
              {completed.has(lesson.id) && <span className="lesson-check">✓</span>}
            </div>
            <div className="lesson-card-body">
              <span className="lesson-category" style={{ color: lesson.color }}>{lesson.category}</span>
              <h3 className="lesson-title">{lesson.title}</h3>
              <div className="lesson-meta">
                <span className="lesson-difficulty" style={{ color: DIFFICULTY_COLORS[lesson.difficulty] }}>
                  {lesson.difficulty}
                </span>
                <span className="lesson-duration">⏱ {lesson.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
