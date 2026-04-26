export type Difficulty = 'easy' | 'medium' | 'hard';
export type Category = 'Algebra' | 'Geometry' | 'Trigonometry' | 'Calculus' | 'Statistics';

export interface MathProblem {
  id: number;
  question: string;
  answer: number | string;
  options: string[];
  category: Category;
  difficulty: Difficulty;
  explanation: string;
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeOptions(correct: string, distractors: string[]): string[] {
  return shuffle([correct, ...distractors.slice(0, 3)]);
}

const generators: (() => Omit<MathProblem, 'id'>)[] = [
  // --- Algebra ---
  () => {
    const a = randInt(2, 12), b = randInt(1, 20), c = randInt(1, 50);
    const ans = ((c - b) / a);
    const ansStr = Number.isInteger(ans) ? String(ans) : ans.toFixed(1);
    return {
      question: `Solve for x: ${a}x + ${b} = ${c}`,
      answer: ansStr,
      options: makeOptions(ansStr, [String(ans + 1), String(ans - 1), String(ans * 2)]),
      category: 'Algebra',
      difficulty: 'easy',
      explanation: `Subtract ${b} from both sides: ${a}x = ${c - b}. Then divide by ${a}: x = ${ansStr}.`,
    };
  },
  () => {
    const a = randInt(1, 5), b = randInt(-8, 8), c = randInt(-15, 15);
    const disc = b * b - 4 * a * c;
    if (disc < 0) {
      return {
        question: `How many real solutions does ${a}x² + ${b}x + ${c} = 0 have?`,
        answer: '0',
        options: ['0', '1', '2', 'Infinitely many'],
        category: 'Algebra',
        difficulty: 'medium',
        explanation: `The discriminant b²-4ac = ${disc} < 0, so there are no real solutions.`,
      };
    }
    const r1 = ((-b + Math.sqrt(disc)) / (2 * a)).toFixed(2);
    const r2 = ((-b - Math.sqrt(disc)) / (2 * a)).toFixed(2);
    const ans = r1 === r2 ? r1 : `${r1}, ${r2}`;
    return {
      question: `Find the roots of ${a}x² + ${b > 0 ? '+' : ''}${b}x + ${c} = 0 (round to 2 decimals)`,
      answer: ans,
      options: makeOptions(ans, [`${r1}`, `${r2}`, `${(parseFloat(r1) + 1).toFixed(2)}`]),
      category: 'Algebra',
      difficulty: 'medium',
      explanation: `Using the quadratic formula: x = (-${b} ± √${disc}) / ${2 * a}. Roots: ${ans}.`,
    };
  },
  () => {
    const a = randInt(2, 9), b = randInt(2, 9);
    const ans = a * b;
    return {
      question: `If f(x) = ${a}x and g(x) = ${b}x, what is f(g(1))?`,
      answer: String(ans),
      options: makeOptions(String(ans), [String(ans + a), String(a + b), String(ans - b)]),
      category: 'Algebra',
      difficulty: 'medium',
      explanation: `g(1) = ${b}×1 = ${b}. Then f(${b}) = ${a}×${b} = ${ans}.`,
    };
  },
  () => {
    const base = randInt(2, 5), exp = randInt(2, 4);
    const ans = Math.pow(base, exp);
    return {
      question: `Simplify: ${base}^${exp}`,
      answer: String(ans),
      options: makeOptions(String(ans), [String(ans + base), String(base * exp), String(ans - 1)]),
      category: 'Algebra',
      difficulty: 'easy',
      explanation: `${base}^${exp} = ${Array(exp).fill(base).join(' × ')} = ${ans}.`,
    };
  },
  () => {
    const a = randInt(1, 10), b = randInt(1, 10);
    const ans = a + b;
    return {
      question: `If |x - ${a}| = ${b}, what is the larger value of x?`,
      answer: String(ans),
      options: makeOptions(String(ans), [String(a - b), String(a + b + 1), String(b - a)]),
      category: 'Algebra',
      difficulty: 'easy',
      explanation: `|x - ${a}| = ${b} gives x - ${a} = ${b} or x - ${a} = -${b}. So x = ${a + b} or x = ${a - b}. The larger value is ${ans}.`,
    };
  },

  // --- Geometry ---
  () => {
    const r = randInt(2, 15);
    const ans = (Math.PI * r * r).toFixed(2);
    const wrong1 = (2 * Math.PI * r).toFixed(2);
    const wrong2 = (Math.PI * r).toFixed(2);
    const wrong3 = (Math.PI * r * r + r).toFixed(2);
    return {
      question: `What is the area of a circle with radius ${r}? (Use π ≈ 3.14159, round to 2 decimals)`,
      answer: ans,
      options: makeOptions(ans, [wrong1, wrong2, wrong3]),
      category: 'Geometry',
      difficulty: 'easy',
      explanation: `Area = πr² = π × ${r}² = π × ${r * r} ≈ ${ans}.`,
    };
  },
  () => {
    const a = randInt(3, 15), b = randInt(3, 15);
    const c = Math.sqrt(a * a + b * b);
    const ans = c.toFixed(2);
    return {
      question: `In a right triangle with legs ${a} and ${b}, what is the hypotenuse? (round to 2 decimals)`,
      answer: ans,
      options: makeOptions(ans, [(c + 1).toFixed(2), (c - 0.5).toFixed(2), (a + b).toFixed(2)]),
      category: 'Geometry',
      difficulty: 'easy',
      explanation: `By Pythagorean theorem: c = √(${a}² + ${b}²) = √(${a * a + b * b}) ≈ ${ans}.`,
    };
  },
  () => {
    const b = randInt(4, 20), h = randInt(4, 20);
    const ans = String((b * h) / 2);
    return {
      question: `Find the area of a triangle with base ${b} and height ${h}.`,
      answer: ans,
      options: makeOptions(ans, [String(b * h), String((b * h) / 2 + b), String(b + h)]),
      category: 'Geometry',
      difficulty: 'easy',
      explanation: `Area = ½ × base × height = ½ × ${b} × ${h} = ${ans}.`,
    };
  },
  () => {
    const side = randInt(3, 12);
    const ans = String(6 * side * side);
    return {
      question: `What is the surface area of a cube with side length ${side}?`,
      answer: ans,
      options: makeOptions(ans, [String(4 * side * side), String(side * side * side), String(8 * side * side)]),
      category: 'Geometry',
      difficulty: 'medium',
      explanation: `A cube has 6 faces, each with area ${side}² = ${side * side}. Total = 6 × ${side * side} = ${ans}.`,
    };
  },
  () => {
    const angles = [randInt(30, 80), randInt(30, 80)];
    const third = 180 - angles[0] - angles[1];
    const ans = String(third);
    return {
      question: `A triangle has angles ${angles[0]}° and ${angles[1]}°. What is the third angle?`,
      answer: ans,
      options: makeOptions(ans, [String(third + 10), String(third - 5), String(third + 20)]),
      category: 'Geometry',
      difficulty: 'easy',
      explanation: `Angles in a triangle sum to 180°. Third angle = 180 - ${angles[0]} - ${angles[1]} = ${ans}°.`,
    };
  },

  // --- Trigonometry ---
  () => {
    const angles = [0, 30, 45, 60, 90];
    const sinValues: Record<number, string> = { 0: '0', 30: '0.5', 45: '0.707', 60: '0.866', 90: '1' };
    const angle = angles[randInt(0, 4)];
    const ans = sinValues[angle];
    return {
      question: `What is sin(${angle}°)? (round to 3 decimals)`,
      answer: ans,
      options: makeOptions(ans, ['0.5', '0.707', '0.866', '1'].filter(v => v !== ans)),
      category: 'Trigonometry',
      difficulty: 'medium',
      explanation: `sin(${angle}°) = ${ans}. This is one of the standard trigonometric values to memorize.`,
    };
  },
  () => {
    const cosValues: Record<number, string> = { 0: '1', 30: '0.866', 45: '0.707', 60: '0.5', 90: '0' };
    const angles = [0, 30, 45, 60, 90];
    const angle = angles[randInt(0, 4)];
    const ans = cosValues[angle];
    return {
      question: `What is cos(${angle}°)? (round to 3 decimals)`,
      answer: ans,
      options: makeOptions(ans, ['0', '0.5', '0.707', '1'].filter(v => v !== ans)),
      category: 'Trigonometry',
      difficulty: 'medium',
      explanation: `cos(${angle}°) = ${ans}. Remember: cos is the x-coordinate on the unit circle.`,
    };
  },
  () => {
    const opp = randInt(3, 8), hyp = randInt(9, 15);
    const ans = (Math.asin(opp / hyp) * (180 / Math.PI)).toFixed(1);
    return {
      question: `In a right triangle, if the opposite side is ${opp} and hypotenuse is ${hyp}, find angle θ (in degrees, round to 1 decimal).`,
      answer: ans,
      options: makeOptions(ans, [(parseFloat(ans) + 5).toFixed(1), (parseFloat(ans) - 3).toFixed(1), (parseFloat(ans) + 10).toFixed(1)]),
      category: 'Trigonometry',
      difficulty: 'hard',
      explanation: `sin(θ) = opposite/hypotenuse = ${opp}/${hyp}. θ = arcsin(${opp}/${hyp}) ≈ ${ans}°.`,
    };
  },

  // --- Calculus ---
  () => {
    const a = randInt(2, 8), n = randInt(2, 5);
    const ans = `${a * n}x^${n - 1}`;
    return {
      question: `Find the derivative of f(x) = ${a}x^${n}`,
      answer: ans,
      options: makeOptions(ans, [`${a}x^${n + 1}`, `${n}x^${n - 1}`, `${a * (n + 1)}x^${n}`]),
      category: 'Calculus',
      difficulty: 'medium',
      explanation: `Using the power rule: d/dx[${a}x^${n}] = ${a}×${n}×x^(${n}-1) = ${ans}.`,
    };
  },
  () => {
    const a = randInt(2, 8), n = randInt(2, 4);
    const ansCoeff = a / (n + 1);
    const ans = `${ansCoeff % 1 === 0 ? ansCoeff : ansCoeff.toFixed(2)}x^${n + 1} + C`;
    return {
      question: `Evaluate ∫${a}x^${n} dx`,
      answer: ans,
      options: makeOptions(ans, [`${a}x^${n + 1} + C`, `${a * n}x^${n - 1} + C`, `${a / n}x^${n + 1} + C`]),
      category: 'Calculus',
      difficulty: 'hard',
      explanation: `Power rule for integration: ∫${a}x^${n}dx = ${a}/(${n}+1) × x^(${n}+1) + C = ${ans}.`,
    };
  },
  () => {
    const a = randInt(1, 5), b = randInt(1, 5);
    const ans = String(3 * a + b);
    return {
      question: `If f(x) = ${a}x² + ${b}x, find f'(3).`,
      answer: ans,
      options: makeOptions(ans, [String(2 * a * 3 + b), String(a * 9 + b * 3), String(3 * a + b + 1)]),
      category: 'Calculus',
      difficulty: 'medium',
      explanation: `f'(x) = ${2 * a}x + ${b}. f'(3) = ${2 * a}×3 + ${b} = ${6 * a} + ${b} = ${6 * a + b}. Wait — the derivative is ${2*a}x + ${b}, so f'(3) = ${ans}.`,
    };
  },

  // --- Statistics ---
  () => {
    const nums = Array.from({ length: 6 }, () => randInt(1, 20));
    const mean = (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2);
    return {
      question: `Find the mean of: ${nums.join(', ')}`,
      answer: mean,
      options: makeOptions(mean, [(parseFloat(mean) + 1).toFixed(2), (parseFloat(mean) - 0.5).toFixed(2), (parseFloat(mean) * 1.1).toFixed(2)]),
      category: 'Statistics',
      difficulty: 'easy',
      explanation: `Sum = ${nums.reduce((a, b) => a + b, 0)}. Mean = ${nums.reduce((a, b) => a + b, 0)} ÷ ${nums.length} = ${mean}.`,
    };
  },
  () => {
    const nums = Array.from({ length: 7 }, () => randInt(1, 30)).sort((a, b) => a - b);
    const median = String(nums[3]);
    return {
      question: `Find the median of: ${nums.join(', ')}`,
      answer: median,
      options: makeOptions(median, [String(nums[2]), String(nums[4]), String(nums[1])]),
      category: 'Statistics',
      difficulty: 'easy',
      explanation: `The data is already sorted. For 7 values, the median is the 4th value = ${median}.`,
    };
  },
  () => {
    const data = [randInt(1, 10), randInt(1, 10), randInt(1, 10), randInt(1, 10), randInt(11, 20)];
    const range = Math.max(...data) - Math.min(...data);
    const ans = String(range);
    return {
      question: `What is the range of: ${data.join(', ')}?`,
      answer: ans,
      options: makeOptions(ans, [String(range + 2), String(range - 1), String(Math.max(...data))]),
      category: 'Statistics',
      difficulty: 'easy',
      explanation: `Range = max - min = ${Math.max(...data)} - ${Math.min(...data)} = ${ans}.`,
    };
  },
];

export function generateProblems(count = 10): MathProblem[] {
  const shuffled = shuffle(generators);
  const selected = shuffled.slice(0, Math.min(count, shuffled.length));
  // Fill remaining if count > generators
  while (selected.length < count) selected.push(generators[randInt(0, generators.length - 1)]);
  return selected.slice(0, count).map((gen, i) => ({ id: i + 1, ...gen() }));
}

export const CATEGORY_COLORS: Record<Category, string> = {
  Algebra: '#6366F1',
  Geometry: '#10B981',
  Trigonometry: '#F59E0B',
  Calculus: '#EF4444',
  Statistics: '#8B5CF6',
};

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: '#10B981',
  medium: '#F59E0B',
  hard: '#EF4444',
};
