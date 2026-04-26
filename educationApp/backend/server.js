require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

function readDb() {
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return { leaderboard: [] };
  }
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// GET /api/leaderboard
app.get('/api/leaderboard', (req, res) => {
  const db = readDb();
  const sorted = [...db.leaderboard].sort((a, b) => b.score - a.score);
  res.json(sorted);
});

// POST /api/scores
app.post('/api/scores', (req, res) => {
  const { name, score, correct, total, timeUsed, subject } = req.body;
  if (!name || name.trim().length === 0) {
    return res.status(400).json({ error: 'Name is required' });
  }
  const db = readDb();
  const trimmedName = name.trim();
  // Drop any existing entry with the same name (case-insensitive) so each player has only one row
  db.leaderboard = db.leaderboard.filter(
    e => e.name.trim().toLowerCase() !== trimmedName.toLowerCase()
  );
  const entry = {
    id: Date.now(),
    name: trimmedName,
    score: Math.round(score),
    correct,
    total,
    timeUsed,
    subject: subject || 'Mixed',
    date: new Date().toLocaleDateString(),
  };
  db.leaderboard.push(entry);
  writeDb(db);
  res.json({ success: true, entry });
});

// POST /api/generate  — Gemini AI question generation
app.post('/api/generate', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return res.status(400).json({ error: 'Gemini API key not configured in backend/.env' });
  }

  const { subject, grade = 11, count = 10 } = req.body;

  const prompt = `Generate ${count} multiple-choice questions for a Grade ${grade} high school student studying "${subject}".
Each question must test understanding, not just memorization.
Return ONLY a valid JSON array. No markdown, no explanation, no extra text.
Format:
[
  {
    "question": "question text here",
    "options": ["option A", "option B", "option C", "option D"],
    "answer": "exact text of correct option",
    "explanation": "one-sentence explanation"
  }
]`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || '';
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const questions = JSON.parse(cleaned);
    res.json({ questions });
  } catch (err) {
    console.error('Gemini error:', err);
    res.status(500).json({ error: String(err) });
  }
});

app.listen(PORT, () => {
  console.log(`LearnHub backend running on http://localhost:${PORT}`);
});
