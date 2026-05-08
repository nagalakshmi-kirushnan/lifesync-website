export const userProfile = {
  name: 'Aarav',
  connection: 'Maya',
  weeklyStudyHours: 18,
  monthlyGoalProgress: 72,
  activeJobs: 6,
};

export const initialGoals = [
  {
    id: 1,
    title: 'Finish React portfolio',
    category: 'Career',
    progress: 68,
  },
  {
    id: 2,
    title: 'Study data structures',
    category: 'College',
    progress: 44,
  },
  {
    id: 3,
    title: 'Plan weekend budget',
    category: 'Couple',
    progress: 82,
  },
];

export const initialMessages = [
  {
    id: 1,
    sender: 'Maya',
    text: 'Let us finish the budget goal tonight?',
    mine: false,
  },
  {
    id: 2,
    sender: 'You',
    text: 'Yes. I also added two companies to the job tracker.',
    mine: true,
  },
  {
    id: 3,
    sender: 'Maya',
    text: 'Perfect. I will review your resume after class.',
    mine: false,
  },
];

export const initialJobs = [
  {
    id: 1,
    company: 'BrightLabs',
    role: 'Frontend Intern',
    status: 'Applied',
  },
  {
    id: 2,
    company: 'CloudNest',
    role: 'Junior React Developer',
    status: 'Interview',
  },
  {
    id: 3,
    company: 'Northstar Studio',
    role: 'UI Engineer',
    status: 'Saved',
  },
];
