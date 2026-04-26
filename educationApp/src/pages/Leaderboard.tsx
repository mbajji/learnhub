import { useState, useEffect } from 'react';
import './Leaderboard.css';

interface Entry {
  id: number;
  name: string;
  score: number;
  correct: number;
  total: number;
  timeUsed: number;
  subject: string;
  date: string;
}

const AVATAR_COLORS = ['#7C3AED','#4F46E5','#059669','#DC2626','#D97706','#0891B2','#BE185D','#65A30D'];

function initials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function Leaderboard() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => { fetchLeaderboard(); }, []);

  async function fetchLeaderboard() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/leaderboard');
      if (!res.ok) throw new Error('Server returned ' + res.status);
      const data: Entry[] = await res.json();
      setEntries(data);
    } catch {
      setError('Could not reach the backend. Run: npm run dev:backend');
    } finally {
      setLoading(false);
    }
  }

  const filtered = entries.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));
  const top3 = filtered.slice(0, 3);

  return (
    <div className="leaderboard-page">
      <div className="lb-header">
        <div>
          <h1 className="page-title">Leaderboard</h1>
          <p className="page-subtitle">Live rankings — updated when players submit scores</p>
        </div>
        <button className="lb-refresh-btn" onClick={fetchLeaderboard} disabled={loading}>
          {loading ? '⟳ Loading…' : '↻ Refresh'}
        </button>
      </div>

      {error && (
        <div className="lb-error">
          ⚠️ {error}
        </div>
      )}

      {/* Podium */}
      {!loading && top3.length >= 3 && (
        <div className="podium-section">
          <div className="podium">
            {[top3[1], top3[0], top3[2]].map((e, slot) => {
              const rank = slot === 0 ? 2 : slot === 1 ? 1 : 3;
              const medals = ['🥈','👑','🥉'];
              const sizes = [52, 64, 52];
              return (
                <div key={e.id} className={`podium-slot podium-slot--${rank}`}>
                  {rank === 1 && <div className="podium-crown">👑</div>}
                  <div
                    className={`podium-avatar ${rank === 1 ? 'podium-avatar--1' : ''}`}
                    style={{ width: sizes[slot], height: sizes[slot], background: AVATAR_COLORS[e.id % AVATAR_COLORS.length] }}
                  >
                    {initials(e.name)}
                  </div>
                  <p className="podium-name">{e.name.split(' ')[0]}</p>
                  <p className="podium-score">{e.score.toLocaleString()} pts</p>
                  <div className="podium-stand">{medals[slot]}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="lb-controls">
        <input
          className="search-input"
          placeholder="Search player…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span className="lb-count">{filtered.length} player{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="lb-table">
        <div className="lb-table-header">
          <span>Rank</span>
          <span>Player</span>
          <span>Score</span>
          <span>Accuracy</span>
          <span>Time</span>
          <span>Date</span>
        </div>

        {loading && (
          <div className="lb-loading">
            <div className="lb-spinner" />
            Loading scores…
          </div>
        )}

        {!loading && filtered.map((e, i) => {
          const accuracy = Math.round((e.correct / e.total) * 100);
          const mins = Math.floor(e.timeUsed / 60);
          const secs = e.timeUsed % 60;
          const timeStr = `${mins}:${String(secs).padStart(2, '0')}`;
          return (
            <div key={e.id} className="lb-row">
              <div className="lb-rank">
                {i === 0 ? <span className="rank-badge">👑</span> : i === 1 ? <span className="rank-badge">🥈</span> : i === 2 ? <span className="rank-badge">🥉</span> : <span className="rank-num">#{i + 1}</span>}
              </div>
              <div className="lb-student">
                <div className="lb-avatar" style={{ background: AVATAR_COLORS[e.id % AVATAR_COLORS.length] }}>
                  {initials(e.name)}
                </div>
                <div>
                  <p className="lb-name">{e.name}</p>
                  <p className="lb-subject">{e.subject}</p>
                </div>
              </div>
              <div className="lb-score-cell">
                <span className="lb-score">{e.score.toLocaleString()}</span>
                <div className="score-bar">
                  <div
                    className="score-bar-fill"
                    style={{ width: `${Math.min(100, (e.score / 1400) * 100)}%`, background: i < 3 ? '#F59E0B' : '#7C3AED' }}
                  />
                </div>
              </div>
              <span className="lb-accuracy" style={{ color: accuracy >= 80 ? '#10B981' : accuracy >= 50 ? '#F59E0B' : '#EF4444' }}>
                {accuracy}% ({e.correct}/{e.total})
              </span>
              <span className="lb-time">{timeStr}</span>
              <span className="lb-date">{e.date}</span>
            </div>
          );
        })}

        {!loading && filtered.length === 0 && (
          <div className="lb-empty">
            {entries.length === 0 ? 'No scores yet — complete a Daily Challenge to appear here!' : 'No players found.'}
          </div>
        )}
      </div>
    </div>
  );
}
