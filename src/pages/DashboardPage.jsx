import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

function DashboardPage({ profile, onNavigate }) {
  const quickActions = [
    { label: 'Chat', page: 'chat' },
    { label: 'Add Goal', page: 'goals' },
    { label: 'Job Tracker', page: 'jobs' },
  ];

  return (
    <main className="page-shell">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Today in sync</p>
          <h1>Hi {profile.name} 👋</h1>
          <p>
            You are connected with <strong>{profile.connection}</strong>. Keep moving together
            with small, steady updates.
          </p>
        </div>
        <div className="hero-stat">
          <span>{profile.monthlyGoalProgress}%</span>
          <small>Monthly goal progress</small>
        </div>
      </section>

      <section className="dashboard-grid">
        <Card className="metric-card">
          <span className="card-kicker">Goals</span>
          <h2>Goals progress</h2>
          <ProgressBar value={profile.monthlyGoalProgress} label="Shared goals" />
        </Card>

        <Card className="metric-card">
          <span className="card-kicker">Study</span>
          <h2>{profile.weeklyStudyHours} hours</h2>
          <p>Focused study time logged this week.</p>
        </Card>

        <Card className="metric-card">
          <span className="card-kicker">Careers</span>
          <h2>{profile.activeJobs} jobs</h2>
          <p>Applications, saved roles, and interviews in progress.</p>
        </Card>
      </section>

      <Card className="quick-actions-card">
        <div>
          <span className="card-kicker">Quick actions</span>
          <h2>Jump back into your flow</h2>
        </div>
        <div className="quick-actions">
          {quickActions.map((action) => (
            <Button key={action.page} variant="secondary" onClick={() => onNavigate(action.page)}>
              {action.label}
            </Button>
          ))}
        </div>
      </Card>
    </main>
  );
}

export default DashboardPage;
