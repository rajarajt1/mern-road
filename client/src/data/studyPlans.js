export const studyPlans = [
  {
    id: 'intense-6',
    name: '6-Month Intense',
    hours: '5-6h/day',
    description: 'Fast-track plan for career switchers with high daily focus.',
    color: 'from-rose-500 to-orange-500',
    months: [
      { m: 'Month 1', focus: 'Foundations + JS', deliverable: '3 mini apps' },
      { m: 'Month 2', focus: 'React basics + routing', deliverable: 'Frontend dashboard' },
      { m: 'Month 3', focus: 'Advanced React + Query', deliverable: 'Data-rich SPA' },
      { m: 'Month 4', focus: 'Node/Express + MongoDB', deliverable: 'Secure API' },
      { m: 'Month 5', focus: 'Full MERN integration', deliverable: 'Team-ready product' },
      { m: 'Month 6', focus: 'Capstone + deploy', deliverable: 'Portfolio flagship' }
    ]
  },
  {
    id: 'realistic-9',
    name: '9-Month Realistic ⭐',
    hours: '2-4h/day',
    description: 'Best balance for consistent progress while studying or working.',
    color: 'from-brand-500 to-indigo-500',
    months: [
      { m: 'Month 1', focus: 'Setup + fundamentals', deliverable: 'Solid workflow setup' },
      { m: 'Month 2', focus: 'JavaScript depth', deliverable: 'Interactive apps' },
      { m: 'Month 3', focus: 'Git/tooling + React basics', deliverable: 'Multi-page React app' },
      { m: 'Month 4', focus: 'Advanced React ecosystem', deliverable: 'Data dashboard' },
      { m: 'Month 5', focus: 'Node/Express fundamentals', deliverable: 'REST API v1' },
      { m: 'Month 6', focus: 'MongoDB + Mongoose', deliverable: 'Data models + queries' },
      { m: 'Month 7', focus: 'Auth + security', deliverable: 'Protected full-stack app' },
      { m: 'Month 8', focus: 'Testing + deployment', deliverable: 'Production release' },
      { m: 'Month 9', focus: 'Capstone polish', deliverable: 'Interview-ready portfolio' }
    ]
  },
  {
    id: 'balanced-12',
    name: '12-Month Balanced',
    hours: '1-2h/day',
    description: 'Sustainable long-term plan for deep understanding and consistency.',
    color: 'from-emerald-500 to-cyan-500',
    months: [
      { m: 'Month 1', focus: 'Environment + mindset', deliverable: 'Learning system' },
      { m: 'Month 2', focus: 'HTML/CSS', deliverable: 'Responsive web pages' },
      { m: 'Month 3', focus: 'JavaScript core', deliverable: 'Mini tools set' },
      { m: 'Month 4', focus: 'Advanced JS + browser APIs', deliverable: 'Data widgets' },
      { m: 'Month 5', focus: 'Git + collaboration', deliverable: 'Open-source contribution' },
      { m: 'Month 6', focus: 'React foundations', deliverable: 'Component library' },
      { m: 'Month 7', focus: 'React advanced patterns', deliverable: 'Polished SPA' },
      { m: 'Month 8', focus: 'Node + Express', deliverable: 'API service' },
      { m: 'Month 9', focus: 'MongoDB + Mongoose', deliverable: 'Data-rich backend' },
      { m: 'Month 10', focus: 'MERN integration', deliverable: 'End-to-end app' },
      { m: 'Month 11', focus: 'Security + testing', deliverable: 'Stable release candidate' },
      { m: 'Month 12', focus: 'Capstone + specialization', deliverable: 'Career portfolio' }
    ]
  }
];

export const weeklyPlan = [
  { week: 'Weeks 1-2', focus: 'Setup, environment, and fundamentals' },
  { week: 'Weeks 3-4', focus: 'Deep JavaScript syntax and DOM' },
  { week: 'Weeks 5-6', focus: 'Async JS, APIs, local storage' },
  { week: 'Weeks 7-8', focus: 'Git/GitHub workflows and tooling' },
  { week: 'Weeks 9-10', focus: 'React basics and routing' },
  { week: 'Weeks 11-12', focus: 'Forms, hooks, and reusable components' },
  { week: 'Weeks 13-14', focus: 'Advanced React + TanStack Query' },
  { week: 'Weeks 15-16', focus: 'Node.js + Express fundamentals' },
  { week: 'Weeks 17-18', focus: 'REST API design + middleware' },
  { week: 'Weeks 19-20', focus: 'MongoDB + Mongoose modeling' },
  { week: 'Weeks 21-22', focus: 'Auth, JWT, and security hardening' },
  { week: 'Weeks 23-24', focus: 'Full MERN integration project' },
  { week: 'Weeks 25-26', focus: 'Testing + quality assurance' },
  { week: 'Weeks 27-28', focus: 'Deployment + monitoring basics' },
  { week: 'Weeks 29-30', focus: 'Capstone planning and architecture' },
  { week: 'Weeks 31-32', focus: 'Capstone build sprint' },
  { week: 'Weeks 33-34', focus: 'Polish, docs, and portfolio publish' }
];

export const dailyFormats = [
  {
    id: '2h',
    title: '2-Hour Focus',
    blocks: [
      { time: '25m', label: 'Concept learning' },
      { time: '25m', label: 'Code-along implementation' },
      { time: '10m', label: 'Break + notes' },
      { time: '35m', label: 'Practice challenge' },
      { time: '25m', label: 'Review and summarize' }
    ]
  },
  {
    id: '4h',
    title: '4-Hour Builder',
    blocks: [
      { time: '45m', label: 'Theory and planning' },
      { time: '90m', label: 'Feature implementation' },
      { time: '20m', label: 'Break' },
      { time: '75m', label: 'Debug + refactor' },
      { time: '30m', label: 'Notes and commit' }
    ]
  },
  {
    id: '6h',
    title: '6-Hour Intensive',
    blocks: [
      { time: '60m', label: 'Learning sprint' },
      { time: '120m', label: 'Deep implementation' },
      { time: '30m', label: 'Break + walk' },
      { time: '120m', label: 'Project build block' },
      { time: '45m', label: 'Testing and polish' },
      { time: '45m', label: 'Retrospective + next-day plan' }
    ]
  }
];

export const day30Plan = [
  { day: 1, week: 1, task: 'Install tools, configure editor, and verify Node/npm' },
  { day: 2, week: 1, task: 'Learn semantic HTML and build simple page structure' },
  { day: 3, week: 1, task: 'Practice CSS layout with flexbox and spacing systems' },
  { day: 4, week: 1, task: 'Build responsive navbar and hero section' },
  { day: 5, week: 1, task: 'JavaScript basics: variables, functions, conditions' },
  { day: 6, week: 1, task: 'DOM events: click handlers and form interactions' },
  { day: 7, week: 1, task: 'Weekly review and mini challenge build' },
  { day: 8, week: 2, task: 'Arrays/objects and map/filter/reduce practice' },
  { day: 9, week: 2, task: 'Async JS with promises and async-await' },
  { day: 10, week: 2, task: 'Fetch API and display external data' },
  { day: 11, week: 2, task: 'Create Todo app with localStorage persistence' },
  { day: 12, week: 2, task: 'Refactor Todo app into reusable modules' },
  { day: 13, week: 2, task: 'Git branching, commits, and remote pushes' },
  { day: 14, week: 2, task: 'Weekly review and publish project on GitHub' },
  { day: 15, week: 3, task: 'Initialize first Vite React app and understand JSX' },
  { day: 16, week: 3, task: 'Build reusable components and pass props' },
  { day: 17, week: 3, task: 'Manage state with useState in a feature card' },
  { day: 18, week: 3, task: 'Lifecycle data fetch with useEffect' },
  { day: 19, week: 3, task: 'React Router setup with nested layout' },
  { day: 20, week: 3, task: 'Create form with controlled inputs and validation' },
  { day: 21, week: 3, task: 'Weekly review and refactor component structure' },
  { day: 22, week: 4, task: 'Set up Express server and API routes' },
  { day: 23, week: 4, task: 'Connect MongoDB and model first schema' },
  { day: 24, week: 4, task: 'Build CRUD endpoints and test with Postman' },
  { day: 25, week: 4, task: 'Add auth route with password hashing' },
  { day: 26, week: 4, task: 'Integrate React frontend with backend API' },
  { day: 27, week: 4, task: 'Implement loading/error toasts and retries' },
  { day: 28, week: 4, task: 'Deploy frontend preview and backend test instance' },
  { day: 29, week: 4, task: 'Polish UI, add README, and final checks' },
  { day: 30, week: 4, task: 'Retrospective and plan next 60 days' }
];
