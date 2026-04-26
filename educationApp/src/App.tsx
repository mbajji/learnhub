import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { MyCourses } from './pages/MyCourses';
import { DailyChallenge } from './pages/DailyChallenge';
import { Leaderboard } from './pages/Leaderboard';
import { Tutorial } from './pages/Tutorial';
import { TypingTest } from './pages/TypingTest';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<MyCourses />} />
            <Route path="/daily-challenge" element={<DailyChallenge />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/tutorial" element={<Tutorial />} />
            <Route path="/typing-test" element={<TypingTest />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
