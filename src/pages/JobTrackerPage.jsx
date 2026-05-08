import { useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';

const statusOptions = ['Saved', 'Applied', 'Interview', 'Offer'];

function JobTrackerPage({ jobs, setJobs }) {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
  });

  function updateField(field, value) {
    setFormData((currentData) => ({ ...currentData, [field]: value }));
  }

  function handleAddJob(event) {
    event.preventDefault();

    if (!formData.company.trim() || !formData.role.trim()) {
      return;
    }

    setJobs((currentJobs) => [
      {
        id: Date.now(),
        company: formData.company.trim(),
        role: formData.role.trim(),
        status: formData.status,
      },
      ...currentJobs,
    ]);
    setFormData({ company: '', role: '', status: 'Applied' });
  }

  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Job tracker</p>
        <h1>Stay organized through every application</h1>
      </section>

      <Card>
        <form className="job-form" onSubmit={handleAddJob}>
          <Input
            label="Company"
            placeholder="Company name"
            value={formData.company}
            onChange={(event) => updateField('company', event.target.value)}
          />
          <Input
            label="Role"
            placeholder="Frontend Developer"
            value={formData.role}
            onChange={(event) => updateField('role', event.target.value)}
          />
          <label className="field">
            <span>Status</span>
            <select
              value={formData.status}
              onChange={(event) => updateField('status', event.target.value)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit">Add Job</Button>
        </form>
      </Card>

      <section className="jobs-list">
        {jobs.map((job) => (
          <Card className="job-card" key={job.id}>
            <div>
              <span className="pill">{job.status}</span>
              <h2>{job.company}</h2>
              <p>{job.role}</p>
            </div>
            <Button variant="ghost">View</Button>
          </Card>
        ))}
      </section>
    </main>
  );
}

export default JobTrackerPage;
