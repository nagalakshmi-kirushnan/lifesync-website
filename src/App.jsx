import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ChatPage from './pages/ChatPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import GoalsPage from './pages/GoalsPage.jsx';
import JobTrackerPage from './pages/JobTrackerPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import { initialGoals, initialJobs, userProfile } from './data/mockData.js';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [goals, setGoals] = useState(initialGoals);
  const [jobs, setJobs] = useState(initialJobs);

  function handleLogout() {
    setIsLoggedIn(false);
    setActivePage('dashboard');
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} onNavigate={setActivePage} onLogout={handleLogout} />

      {activePage === 'dashboard' && (
        <DashboardPage profile={userProfile} onNavigate={setActivePage} />
      )}
      {activePage === 'goals' && <GoalsPage goals={goals} setGoals={setGoals} />}
      {activePage === 'chat' && <ChatPage />}
      {activePage === 'jobs' && <JobTrackerPage jobs={jobs} setJobs={setJobs} />}
    </div>
  );
}

export default App;
