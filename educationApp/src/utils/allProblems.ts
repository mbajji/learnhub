export type Subject =
  | 'Calculus AB'
  | 'Pre-Calculus'
  | 'Algebra II'
  | 'English Literature'
  | 'Physics'
  | 'Chemistry'
  | 'World History';

export interface Problem {
  id: number;
  question: string;
  options: string[];
  answer: string;
  subject: Subject;
  explanation: string;
}

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }
function ri(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function mc(correct: string, wrongs: string[]): string[] {
  const seen = new Set<string>([correct]);
  const unique: string[] = [];
  for (const w of shuffle(wrongs)) {
    if (!seen.has(w)) { seen.add(w); unique.push(w); }
    if (unique.length === 3) break;
  }
  let salt = 1;
  while (unique.length < 3) {
    const filler = `${correct} (alt ${salt++})`;
    if (!seen.has(filler)) { seen.add(filler); unique.push(filler); }
  }
  return shuffle([correct, ...unique]);
}

type ProblemTemplate = () => Omit<Problem, 'id' | 'subject'>;
function withSubject(subject: Subject, templates: ProblemTemplate[]): (() => Omit<Problem, 'id'>)[] {
  return templates.map((t) => () => ({ ...t(), subject }));
}

const algebra2Templates: ProblemTemplate[] = [
  // Core Algebra II ideas: linear/quadratic/polynomial/rational/exponential/log basics
  () => {
    const a = ri(1, 6);
    const b = ri(-12, 12);
    const x = ri(-5, 5);
    const y = a * x + b;
    const ans = String(y);
    return {
      question: `If f(x) = ${a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}, what is f(${x})?`,
      answer: ans,
      options: mc(ans, [String(y + ri(1, 4)), String(y - ri(1, 4)), String(a + b)]),
      explanation: `Substitute x = ${x}: f(${x}) = ${a}(${x}) ${b >= 0 ? '+' : '-'} ${Math.abs(b)} = ${ans}.`,
    };
  },
  () => {
    const a = ri(1, 4);
    const r1 = ri(-6, 6);
    const r2 = ri(-6, 6);
    const b = -a * (r1 + r2);
    const c = a * r1 * r2;
    const ans = r1 === r2 ? String(r1) : `${Math.min(r1, r2)}, ${Math.max(r1, r2)}`;
    return {
      question: `Solve: ${a}x² ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x ${c >= 0 ? '+' : '-'} ${Math.abs(c)} = 0`,
      answer: ans,
      options: shuffle([ans, String(r1), String(r2), `${r1 + 1}, ${r2 - 1}`].filter((v, i, self) => self.indexOf(v) === i)).slice(0, 4),
      explanation: `Factor (or use quadratic roots). The solutions are x = ${r1} and x = ${r2}.`,
    };
  },
  () => {
    const a = ri(1, 5);
    const b = ri(1, 8);
    const ans = String(a * b);
    return {
      question: `Expand: (${a}x)(${b}x)`,
      answer: `${ans}x^2`,
      options: mc(`${ans}x^2`, [`${a + b}x^2`, `${ans}x`, `${ans}x^3`]),
      explanation: `Multiply coefficients and add exponents: (${a}x)(${b}x) = ${a * b}x².`,
    };
  },
  () => {
    const base = ri(2, 6);
    const exp = ri(2, 4);
    const ans = String(base ** exp);
    return {
      question: `Evaluate: ${base}^${exp}`,
      answer: ans,
      options: mc(ans, [String(base * exp), String(base ** (exp + 1)), String(base ** exp + base)]),
      explanation: `${base}^${exp} = ${ans}.`,
    };
  },
  () => {
    const a = ri(2, 9);
    const b = ri(1, 9);
    const ans = String(a + b);
    return {
      question: `Simplify: log₁₀(10^${a}) + log₁₀(10^${b})`,
      answer: ans,
      options: mc(ans, [String(a * b), String(a - b), String(a + b + 1)]),
      explanation: `log₁₀(10^k) = k, so the expression is ${a} + ${b} = ${ans}.`,
    };
  },
  () => {
    const a = ri(2, 5);
    const t = ri(1, 4);
    const ans = String(a ** t);
    return {
      question: `An amount doubles by a factor of ${a} each step. Starting at 1, what is the value after ${t} steps?`,
      answer: ans,
      options: mc(ans, [String(a * t), String(a + t), String(a ** (t + 1))]),
      explanation: `Repeated multiplication gives ${a}^${t} = ${ans}.`,
    };
  },
  () => {
    const a = ri(1, 5);
    const b = ri(1, 6);
    const x = ri(1, 6);
    const y = a * x + b;
    const ans = String(x);
    return {
      question: `Solve for x: ${a}x + ${b} = ${y}`,
      answer: ans,
      options: mc(ans, [String(x + 1), String(x - 1), String(y - b)]),
      explanation: `Subtract ${b}: ${a}x = ${y - b}. Divide by ${a}: x = ${ans}.`,
    };
  },
  () => {
    const a = ri(1, 6);
    const b = ri(1, 6);
    const c = ri(1, 6);
    const d = ri(1, 6);
    const ans = ((a * d) / (b * c)).toFixed(2);
    return {
      question: `Simplify: (${a}/${b}) ÷ (${c}/${d}) (round to 2 dp)`,
      answer: ans,
      options: mc(ans, [(parseFloat(ans) + 0.5).toFixed(2), (parseFloat(ans) - 0.25).toFixed(2), ((a + d) / (b + c)).toFixed(2)]),
      explanation: `Divide by a fraction by multiplying by its reciprocal: (${a}/${b})×(${d}/${c}) ≈ ${ans}.`,
    };
  },
];

const precalcTemplates: ProblemTemplate[] = [
  // Pre-Calc ideas: functions, transformations, trig, sequences, exponentials/logs
  () => {
    const a = ri(1, 5);
    const b = ri(-6, 6);
    const x = ri(-4, 4);
    const ans = String(a * (x - b));
    return {
      question: `If f(x) = ${a}(x ${b >= 0 ? '-' : '+'} ${Math.abs(b)}), what is f(${x})?`,
      answer: ans,
      options: mc(ans, [String(parseInt(ans, 10) + ri(1, 4)), String(parseInt(ans, 10) - ri(1, 4)), String(a * x + b)]),
      explanation: `Plug in x = ${x}: f(${x}) = ${a}(${x} ${b >= 0 ? '-' : '+'} ${Math.abs(b)}) = ${ans}.`,
    };
  },
  () => {
    const m = ri(1, 4);
    const b = ri(-5, 5);
    const ans = String(b);
    return {
      question: `For y = ${m}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}, what is the y-intercept?`,
      answer: ans,
      options: mc(ans, [String(m), String(-b), String(m + b)]),
      explanation: `The y-intercept is the value when x = 0 → y = ${b}.`,
    };
  },
  () => {
    const theta = pick([0, 30, 45, 60, 90]);
    const sin: Record<number, string> = { 0: '0', 30: '1/2', 45: '√2/2', 60: '√3/2', 90: '1' };
    const ans = sin[theta];
    return {
      question: `What is sin(${theta}°)?`,
      answer: ans,
      options: mc(ans, shuffle(['0', '1/2', '√2/2', '√3/2', '1']).filter(v => v !== ans)),
      explanation: `From the unit circle / special triangles: sin(${theta}°) = ${ans}.`,
    };
  },
  () => {
    const theta = pick([0, 30, 45, 60, 90]);
    const cos: Record<number, string> = { 0: '1', 30: '√3/2', 45: '√2/2', 60: '1/2', 90: '0' };
    const ans = cos[theta];
    return {
      question: `What is cos(${theta}°)?`,
      answer: ans,
      options: mc(ans, shuffle(['0', '1/2', '√2/2', '√3/2', '1']).filter(v => v !== ans)),
      explanation: `From the unit circle / special triangles: cos(${theta}°) = ${ans}.`,
    };
  },
  () => {
    const a = ri(2, 5);
    const x = ri(1, 4);
    const ans = String(a ** x);
    return {
      question: `Evaluate: ${a}^${x}`,
      answer: ans,
      options: mc(ans, [String(a * x), String(a ** (x + 1)), String(a ** x + a)]),
      explanation: `${a}^${x} = ${ans}.`,
    };
  },
  () => {
    const a = ri(2, 5);
    const ans = String(a);
    return {
      question: `Solve: log₁₀(10^x) = ${a}`,
      answer: ans,
      options: mc(ans, [String(a + 1), String(a - 1), String(10 ** a)]),
      explanation: `log₁₀(10^x) = x, so x = ${a}.`,
    };
  },
  () => {
    const r = ri(2, 6);
    const n = ri(3, 6);
    const ans = String(r ** (n - 1));
    return {
      question: `Geometric sequence with a₁ = 1 and common ratio r = ${r}. What is aₙ when n = ${n}?`,
      answer: ans,
      options: mc(ans, [String(r * n), String(r ** n), String(r ** (n - 2))]),
      explanation: `aₙ = a₁·r^(n−1) = 1·${r}^${n - 1} = ${ans}.`,
    };
  },
  () => {
    const a = ri(1, 6);
    const b = ri(1, 6);
    const c = ri(1, 6);
    const d = ri(1, 6);
    const ans = ((a / b) * (c / d)).toFixed(2);
    return {
      question: `Simplify: (${a}/${b}) × (${c}/${d}) (round to 2 dp)`,
      answer: ans,
      options: mc(ans, [(parseFloat(ans) + 0.5).toFixed(2), (parseFloat(ans) - 0.25).toFixed(2), ((a + c) / (b + d)).toFixed(2)]),
      explanation: `Multiply numerators and denominators: (${a}×${c})/(${b}×${d}) ≈ ${ans}.`,
    };
  },
];

const calculusABTemplates: ProblemTemplate[] = [
  // Calc AB ideas: limits, derivatives, basic integrals, tangent lines, average rate of change
  () => {
    const a = ri(2, 7);
    const b = ri(1, 6);
    const x = ri(1, 5);
    const ans = String(2 * a * x + b);
    return {
      question: `If f(x) = ${a}x² + ${b}x, what is f'(${x})?`,
      answer: ans,
      options: mc(ans, [String(a * x * x + b * x), String(2 * a + b), String(2 * a * (x + 1) + b)]),
      explanation: `f'(x) = ${2 * a}x + ${b}. So f'(${x}) = ${2 * a}·${x} + ${b} = ${ans}.`,
    };
  },
  () => {
    const a = ri(1, 5);
    const b = ri(1, 8);
    const ans = String(a);
    return {
      question: `If f(x) = ${a}x, what is f'(${b})?`,
      answer: ans,
      options: mc(ans, [String(a * b), String(b), String(a + b)]),
      explanation: `For f(x) = ${a}x, the derivative is constant: f'(x) = ${a}.`,
    };
  },
  () => {
    const n = ri(2, 6);
    return {
      question: `Compute the limit: limₓ→∞ (1 + 1/x)^${n}`,
      answer: '1',
      options: shuffle(['1', 'e', String(n), '∞']),
      explanation: `As x→∞, 1 + 1/x → 1, so (1 + 1/x)^${n} → 1^${n} = 1.`,
    };
  },
  () => {
    const a = ri(1, 6);
    const n = ri(2, 5);
    const ans = `${a * n}x^${n - 1}`;
    return {
      question: `Differentiate: f(x) = ${a}x^${n}`,
      answer: ans,
      options: mc(ans, [`${a}x^${n + 1}`, `${n}x^${n - 1}`, `${a * (n + 1)}x^${n}`]),
      explanation: `Power rule: d/dx[${a}x^${n}] = ${a}·${n}·x^${n - 1} = ${ans}.`,
    };
  },
  () => {
    const a = ri(1, 6);
    const n = ri(1, 4);
    const ans = `${a / (n + 1)}x^${n + 1}`;
    return {
      question: `Find an antiderivative: ∫ ${a}x^${n} dx (ignore +C)`,
      answer: ans,
      options: mc(ans, [`${a}x^${n + 1}`, `${a * n}x^${n - 1}`, `${a / n}x^${n}`]),
      explanation: `∫ x^n dx = x^(n+1)/(n+1), so ∫ ${a}x^${n} dx = ${a}/(${n + 1})·x^${n + 1}.`,
    };
  },
  () => {
    const m = ri(2, 6);
    const x1 = ri(-2, 2);
    const x2 = x1 + ri(1, 4);
    const y1 = m * x1;
    const y2 = m * x2;
    const ans = String(m);
    return {
      question: `For f(x) = ${m}x, what is the average rate of change from x=${x1} to x=${x2}?`,
      answer: ans,
      options: mc(ans, [String((y2 - y1) / (x2 - x1) + 1), String(x2 - x1), String(y2 - y1)]),
      explanation: `Average rate of change = (f(${x2})−f(${x1})) / (${x2}−${x1}) = (${y2}−${y1}) / (${x2 - x1}) = ${m}.`,
    };
  },
  () => {
    const a = ri(1, 4);
    const b = ri(1, 6);
    const x0 = ri(1, 4);
    const slope = 2 * a * x0 + b;
    const y0 = a * x0 * x0 + b * x0;
    const ans = `y = ${slope}x ${y0 - slope * x0 >= 0 ? '+' : '-'} ${Math.abs(y0 - slope * x0)}`;
    return {
      question: `Find the tangent line to f(x) = ${a}x² + ${b}x at x = ${x0}.`,
      answer: ans,
      options: shuffle([ans, `y = ${b}x`, `y = ${slope}x`, `y = ${a}x² + ${b}x`]),
      explanation: `Slope m = f'(${x0}) = ${slope}. Point is (${x0}, ${y0}). Use y = mx + b → ${ans}.`,
    };
  },
];

// ─── ENGLISH ────────────────────────────────────────────────────────────────
const englishTemplates: ProblemTemplate[] = [
  () => {
    const terms = [
      { term: 'metaphor', def: 'A direct comparison between two unlike things without using "like" or "as"', wrongs: ['A comparison using "like" or "as"', 'Exaggerated statement for emphasis', 'Words that imitate sounds'] },
      { term: 'simile', def: 'A comparison using "like" or "as"', wrongs: ['A direct comparison without "like"/"as"', 'Giving human traits to non-human things', 'Repetition of consonant sounds'] },
      { term: 'alliteration', def: 'Repetition of the same consonant sound at the start of words', wrongs: ['Repetition of vowel sounds', 'Words that imitate sounds', 'Exaggerated statement for effect'] },
      { term: 'onomatopoeia', def: 'Words that imitate the sounds they describe (buzz, crack, sizzle)', wrongs: ['A direct comparison', 'Repetition of consonants', 'Giving human traits to objects'] },
      { term: 'personification', def: 'Giving human qualities to non-human things', wrongs: ['A comparison using "like"', 'Repetition of initial sounds', 'A play on words'] },
      { term: 'hyperbole', def: 'Deliberate exaggeration used for emphasis or effect', wrongs: ['A subtle understatement', 'A direct comparison', 'A figure of speech using opposites'] },
      { term: 'irony', def: 'Saying the opposite of what is meant, often for humorous or critical effect', wrongs: ['Exaggerated praise', 'A comparison without "like"', 'Repetition of a phrase'] },
      { term: 'foreshadowing', def: 'Hints or clues about events that will happen later in the story', wrongs: ['Looking back at past events', 'A climactic turning point', 'A character\'s internal monologue'] },
    ];
    const { term, def, wrongs } = pick(terms);
    return {
      question: `What is the literary term for: "${def}"?`,
      answer: term,
      options: mc(term, wrongs),
      explanation: `${term.charAt(0).toUpperCase() + term.slice(1)}: ${def}.`,
    };
  },
  () => {
    const qs = [
      { q: 'Which word is a synonym for "eloquent"?', a: 'articulate', w: ['inarticulate', 'verbose', 'taciturn'] },
      { q: 'Which word is an antonym for "benevolent"?', a: 'malevolent', w: ['generous', 'kind', 'charitable'] },
      { q: '"The pen is mightier than the sword" is an example of what?', a: 'metaphor', w: ['simile', 'alliteration', 'hyperbole'] },
      { q: 'What type of sentence contains two independent clauses joined by a conjunction?', a: 'compound sentence', w: ['simple sentence', 'complex sentence', 'fragment'] },
      { q: 'What is the term for the central character who drives the story?', a: 'protagonist', w: ['antagonist', 'narrator', 'foil'] },
      { q: 'What literary device repeats a vowel sound within nearby words?', a: 'assonance', w: ['alliteration', 'consonance', 'rhyme'] },
      { q: 'In a story, the "climax" refers to what?', a: 'the point of greatest tension', w: ['the opening scene', 'the resolution', 'the setting description'] },
      { q: 'What is the term for a narrator who is not reliable or trustworthy?', a: 'unreliable narrator', w: ['omniscient narrator', 'first-person narrator', 'dramatic irony'] },
    ];
    const item = pick(qs);
    return {
      question: item.q,
      answer: item.a,
      options: mc(item.a, item.w),
      explanation: `Correct answer: ${item.a}.`,
    };
  },
];

// ─── PHYSICS ────────────────────────────────────────────────────────────────
const physicsTemplates: ProblemTemplate[] = [
  () => {
    const m = ri(2, 20), a = ri(1, 10);
    const F = m * a;
    return {
      question: `An object of mass ${m} kg accelerates at ${a} m/s². What is the net force? (F = ma)`,
      answer: `${F} N`,
      options: mc(`${F} N`, [`${F + 5} N`, `${F - m} N`, `${m + a} N`]),
      explanation: `F = ma = ${m} × ${a} = ${F} N.`,
    };
  },
  () => {
    const d = ri(20, 200), t = ri(2, 10);
    const v = (d / t).toFixed(1);
    return {
      question: `An object travels ${d} m in ${t} s. What is its average speed?`,
      answer: `${v} m/s`,
      options: mc(`${v} m/s`, [`${(parseFloat(v) + 2).toFixed(1)} m/s`, `${(d * t).toFixed(0)} m/s`, `${(parseFloat(v) / 2).toFixed(1)} m/s`]),
      explanation: `v = d/t = ${d}/${t} = ${v} m/s.`,
    };
  },
  () => {
    const qs = [
      { q: "Newton's 1st Law states that an object at rest stays at rest unless acted on by a:", a: 'net external force', w: ['gravitational pull', 'friction', 'centripetal acceleration'] },
      { q: 'What is the unit of energy in the SI system?', a: 'joule', w: ['watt', 'newton', 'pascal'] },
      { q: 'What type of wave requires a medium to travel?', a: 'mechanical wave', w: ['electromagnetic wave', 'light wave', 'radio wave'] },
      { q: 'What happens to the wavelength when frequency increases (speed constant)?', a: 'decreases', w: ['increases', 'stays the same', 'doubles'] },
      { q: 'What is the SI unit of electric current?', a: 'ampere', w: ['volt', 'ohm', 'watt'] },
      { q: 'Kinetic energy is defined as:', a: '½mv²', w: ['mgh', 'mv', 'Fd'] },
    ];
    const item = pick(qs);
    return {
      question: item.q,
      answer: item.a,
      options: mc(item.a, item.w),
      explanation: `Correct: ${item.a}.`,
    };
  },
  () => {
    const m = ri(5, 50), h = ri(2, 20);
    const PE = Math.round(m * 10 * h);
    return {
      question: `Mass ${m} kg at height ${h} m. What is the gravitational PE? (g = 10 m/s²)`,
      answer: `${PE} J`,
      options: mc(`${PE} J`, [`${PE + 100} J`, `${PE - 50} J`, `${m * h} J`]),
      explanation: `PE = mgh = ${m} × 10 × ${h} = ${PE} J.`,
    };
  },
];

// ─── CHEMISTRY ──────────────────────────────────────────────────────────────
const chemistryTemplates: ProblemTemplate[] = [
  () => {
    const elements = [
      { sym: 'H', name: 'Hydrogen', num: 1 }, { sym: 'He', name: 'Helium', num: 2 },
      { sym: 'C', name: 'Carbon', num: 6 }, { sym: 'N', name: 'Nitrogen', num: 7 },
      { sym: 'O', name: 'Oxygen', num: 8 }, { sym: 'Na', name: 'Sodium', num: 11 },
      { sym: 'Mg', name: 'Magnesium', num: 12 }, { sym: 'Fe', name: 'Iron', num: 26 },
      { sym: 'Au', name: 'Gold', num: 79 }, { sym: 'Ag', name: 'Silver', num: 47 },
      { sym: 'K', name: 'Potassium', num: 19 }, { sym: 'Ca', name: 'Calcium', num: 20 },
      { sym: 'Cu', name: 'Copper', num: 29 }, { sym: 'Cl', name: 'Chlorine', num: 17 },
    ];
    const el = pick(elements);
    const others = shuffle(elements.filter(e => e.sym !== el.sym)).slice(0, 3);
    if (Math.random() > 0.5) {
      return {
        question: `What is the chemical symbol for ${el.name}?`,
        answer: el.sym,
        options: shuffle([el.sym, ...others.map(o => o.sym)]),
        explanation: `${el.name} has symbol ${el.sym} and atomic number ${el.num}.`,
      };
    } else {
      return {
        question: `What element has the symbol "${el.sym}"?`,
        answer: el.name,
        options: shuffle([el.name, ...others.map(o => o.name)]),
        explanation: `${el.sym} is ${el.name}, atomic number ${el.num}.`,
      };
    }
  },
  () => {
    const qs = [
      { q: 'What is the chemical formula for water?', a: 'H₂O', w: ['H₂O₂', 'HO', 'OH₂'] },
      { q: 'What is the chemical formula for carbon dioxide?', a: 'CO₂', w: ['CO', 'C₂O', 'CO₃'] },
      { q: 'What is the pH of a neutral solution?', a: '7', w: ['0', '14', '4'] },
      { q: 'What type of bond involves sharing electrons?', a: 'covalent bond', w: ['ionic bond', 'metallic bond', 'hydrogen bond'] },
      { q: 'Which state of matter has a definite volume but no definite shape?', a: 'liquid', w: ['solid', 'gas', 'plasma'] },
      { q: 'What is the most abundant gas in Earth\'s atmosphere?', a: 'nitrogen', w: ['oxygen', 'carbon dioxide', 'argon'] },
      { q: 'Acids have a pH of:', a: 'less than 7', w: ['greater than 7', 'exactly 7', 'exactly 14'] },
      { q: 'What is the atomic number of Carbon?', a: '6', w: ['12', '8', '4'] },
      { q: 'What is the formula for table salt?', a: 'NaCl', w: ['KCl', 'NaOH', 'CaCl₂'] },
      { q: 'In a chemical reaction, what is conserved?', a: 'mass', w: ['temperature', 'volume', 'pressure'] },
    ];
    const item = pick(qs);
    return {
      question: item.q,
      answer: item.a,
      options: mc(item.a, item.w),
      explanation: `Correct: ${item.a}.`,
    };
  },
];

// ─── HISTORY ────────────────────────────────────────────────────────────────
const historyTemplates: ProblemTemplate[] = [
  () => {
    const qs = [
      { q: 'In what year did World War II end?', a: '1945', w: ['1939', '1941', '1918'] },
      { q: 'The French Revolution began in which year?', a: '1789', w: ['1776', '1804', '1815'] },
      { q: 'Who was the first President of the United States?', a: 'George Washington', w: ['John Adams', 'Thomas Jefferson', 'Benjamin Franklin'] },
      { q: 'The Renaissance began in which country?', a: 'Italy', w: ['France', 'England', 'Germany'] },
      { q: 'What ancient wonder was located in Alexandria, Egypt?', a: 'The Lighthouse', w: ['The Colosseum', 'The Hanging Gardens', 'The Parthenon'] },
      { q: 'The fall of the Roman Empire in the West occurred in:', a: '476 AD', w: ['1066 AD', '1453 AD', '410 AD'] },
      { q: 'The Magna Carta was signed in:', a: '1215', w: ['1066', '1453', '1492'] },
      { q: 'Which empire built the Colosseum?', a: 'Roman Empire', w: ['Greek Empire', 'Ottoman Empire', 'Byzantine Empire'] },
      { q: 'The Cold War was primarily between which two superpowers?', a: 'USA and USSR', w: ['USA and China', 'UK and USSR', 'Germany and USSR'] },
      { q: 'Who wrote the Declaration of Independence?', a: 'Thomas Jefferson', w: ['George Washington', 'Benjamin Franklin', 'John Adams'] },
      { q: 'The Industrial Revolution began in which country?', a: 'Great Britain', w: ['France', 'Germany', 'United States'] },
      { q: 'Which ancient civilization built the pyramids at Giza?', a: 'Ancient Egypt', w: ['Ancient Rome', 'Ancient Greece', 'Mesopotamia'] },
      { q: 'The Berlin Wall fell in:', a: '1989', w: ['1945', '1961', '1991'] },
      { q: 'Christopher Columbus reached the Americas in:', a: '1492', w: ['1498', '1504', '1488'] },
      { q: 'The atomic bomb was first used in warfare in:', a: '1945', w: ['1943', '1941', '1944'] },
    ];
    const item = pick(qs);
    return {
      question: item.q,
      answer: item.a,
      options: mc(item.a, item.w),
      explanation: `Correct: ${item.a}.`,
    };
  },
];

// ─── SUBJECT-SPECIFIC GENERATOR ─────────────────────────────────────────────
const SUBJECT_GENERATORS: Record<Subject, (() => Omit<Problem, 'id'>)[]> = {
  'Calculus AB': withSubject('Calculus AB', calculusABTemplates),
  'Pre-Calculus': withSubject('Pre-Calculus', precalcTemplates),
  'Algebra II': withSubject('Algebra II', algebra2Templates),
  'English Literature': withSubject('English Literature', englishTemplates),
  'Physics': withSubject('Physics', physicsTemplates),
  'Chemistry': withSubject('Chemistry', chemistryTemplates),
  'World History': withSubject('World History', historyTemplates),
};

function isSubject(subject: string): subject is Subject {
  return subject in SUBJECT_GENERATORS;
}

function buildBankForSubject(subject: Subject, size = 25): Problem[] {
  const generators = SUBJECT_GENERATORS[subject];
  const pool = shuffle([...generators, ...generators, ...generators, ...generators]);
  return pool.slice(0, size).map((gen, i) => ({ id: i + 1, ...gen() }));
}

const SUBJECT_BANKS: Record<Subject, Problem[]> = {
  'Calculus AB': buildBankForSubject('Calculus AB', 25),
  'Pre-Calculus': buildBankForSubject('Pre-Calculus', 25),
  'Algebra II': buildBankForSubject('Algebra II', 25),
  'English Literature': buildBankForSubject('English Literature', 25),
  Physics: buildBankForSubject('Physics', 25),
  Chemistry: buildBankForSubject('Chemistry', 25),
  'World History': buildBankForSubject('World History', 25),
};

export function getSubjectBank(subject: Subject): Problem[] {
  // Return a copy so callers can shuffle/filter safely.
  return [...SUBJECT_BANKS[subject]];
}

export function pickRandomForSubject(subject: Subject | string, count = 10): Problem[] {
  if (!isSubject(subject)) {
    return generateAllProblems(count);
  }
  const bank = SUBJECT_BANKS[subject];
  return shuffle(bank).slice(0, Math.min(count, bank.length)).map((p, i) => ({ ...p, id: i + 1 }));
}

export function generateForSubject(subject: Subject | string, count = 25): Problem[] {
  if (!isSubject(subject)) return generateAllProblems(count);
  // Generate from the bank first; if caller asks > 25, extend with fresh items.
  const bank = SUBJECT_BANKS[subject];
  if (count <= bank.length) {
    return shuffle(bank).slice(0, count).map((p, i) => ({ ...p, id: i + 1 }));
  }
  const extra = buildBankForSubject(subject, count - bank.length);
  const combined = [...bank, ...extra];
  return shuffle(combined).slice(0, count).map((p, i) => ({ ...p, id: i + 1 }));
}

// ─── COMBINED GENERATOR ──────────────────────────────────────────────────────
const ALL_GENERATORS: Array<() => Omit<Problem, 'id'>> = [
  // weight math subjects a bit more (3 math courses on the dashboard)
  ...SUBJECT_GENERATORS['Calculus AB'],
  ...SUBJECT_GENERATORS['Pre-Calculus'],
  ...SUBJECT_GENERATORS['Algebra II'],
  ...SUBJECT_GENERATORS['Calculus AB'],
  ...SUBJECT_GENERATORS['Pre-Calculus'],
  ...SUBJECT_GENERATORS['Algebra II'],

  ...SUBJECT_GENERATORS['English Literature'],
  ...SUBJECT_GENERATORS['English Literature'],

  ...SUBJECT_GENERATORS['Physics'],
  ...SUBJECT_GENERATORS['Physics'],

  ...SUBJECT_GENERATORS['Chemistry'],
  ...SUBJECT_GENERATORS['Chemistry'],

  ...SUBJECT_GENERATORS['World History'],
  ...SUBJECT_GENERATORS['World History'],
];

export function generateAllProblems(count = 10): Problem[] {
  const shuffled = shuffle(ALL_GENERATORS);
  // ensure subject variety: pick at most 3 from same subject
  const result: Problem[] = [];
  const subjectCount: Record<string, number> = {};
  for (const gen of shuffled) {
    if (result.length >= count) break;
    const p = { id: result.length + 1, ...gen() };
    const n = subjectCount[p.subject] || 0;
    if (n < 3) {
      result.push(p);
      subjectCount[p.subject] = n + 1;
    }
  }
  // fill remaining if needed
  while (result.length < count) {
    const gen = pick(ALL_GENERATORS);
    result.push({ id: result.length + 1, ...gen() });
  }
  return result;
}

export const SUBJECT_COLORS: Record<Subject, string> = {
  'Calculus AB': '#8B5CF6',
  'Pre-Calculus': '#EC4899',
  'Algebra II': '#6366F1',
  'English Literature': '#3B82F6',
  Physics: '#14B8A6',
  Chemistry: '#22C55E',
  'World History': '#F59E0B',
};
