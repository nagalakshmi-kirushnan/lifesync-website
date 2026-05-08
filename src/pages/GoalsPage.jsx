import { useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

function GoalsPage({ goals, setGoals }) {
  const [goalTitle, setGoalTitle] = useState('');

  function handleAddGoal(event) {
    event.preventDefault();

    const trimmedTitle = goalTitle.trim();
    if (!trimmedTitle) {
      return;
    }

    setGoals((currentGoals) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        category: 'New',
        progress: 10,
      },
      ...currentGoals,
    ]);
    setGoalTitle('');
  }

  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Shared goals</p>
        <h1>Plan, track, and celebrate progress</h1>
      </section>

      <Card>
        <form className="inline-form" onSubmit={handleAddGoal}>
          <Input
            label="New goal"
            placeholder="Example: Apply to 5 companies this week"
            value={goalTitle}
            onChange={(event) => setGoalTitle(event.target.value)}
          />
          <Button type="submit">Add Goal</Button>
        </form>
      </Card>

      <section className="list-grid">
        {goals.map((goal) => (
          <Card className="goal-card" key={goal.id}>
            <div className="goal-topline">
              <span className="pill">{goal.category}</span>
              <span>{goal.progress}% done</span>
            </div>
            <h2>{goal.title}</h2>
            <ProgressBar value={goal.progress} label="Progress" />
          </Card>
        ))}
      </section>
    </main>
  );
}

export default GoalsPage;
