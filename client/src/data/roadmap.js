export const phases = [
  {
    id: 'phase-0',
    number: 0,
    title: 'Setup & Mindset',
    icon: '🧭',
    color: 'from-brand-500 to-indigo-500',
    duration: '1 week',
    summary: 'Set learning cadence, toolchain, and goals before writing serious code.',
    why: 'Clear goals and reliable tooling reduce frustration and keep momentum high.',
    musts: [
      'Install Node.js, Git, VS Code, and MongoDB tools',
      'Create a focused weekly schedule and commit target',
      'Learn terminal navigation and file basics',
      'Understand client-server-database architecture'
    ],
    checklist: [
      { id: 'p0-1', label: 'Install core tools and extensions' },
      { id: 'p0-2', label: 'Create GitHub account and profile README' },
      { id: 'p0-3', label: 'Set up workspace folders and naming conventions' },
      { id: 'p0-4', label: 'Write measurable 30/60/90 day goals' }
    ],
    outcome: 'You start with clarity, consistency, and a production-ready dev environment.'
  },
  {
    id: 'phase-1',
    number: 1,
    title: 'HTML/CSS/JS Fundamentals',
    icon: '🎨',
    color: 'from-pink-500 to-orange-500',
    duration: '3-4 weeks',
    summary: 'Build strong web fundamentals to make React and Node easier.',
    why: 'Frameworks change, but browser fundamentals remain your long-term leverage.',
    musts: [
      'Semantic HTML and accessibility basics',
      'CSS layout with Flexbox and Grid',
      'Core JavaScript syntax and control flow',
      'DOM events and state-driven UI updates',
      'Async JavaScript and fetch basics'
    ],
    checklist: [
      { id: 'p1-1', label: 'Build responsive landing page from scratch' },
      { id: 'p1-2', label: 'Implement form validation with vanilla JS' },
      { id: 'p1-3', label: 'Consume a public API with fetch and render results' },
      { id: 'p1-4', label: 'Refactor code using reusable functions/modules' },
      { id: 'p1-5', label: 'Practice accessibility roles and keyboard support' }
    ],
    outcome: 'You can build interactive web pages and debug browser behavior confidently.'
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Advanced JS + Browser',
    icon: '🧠',
    color: 'from-violet-500 to-fuchsia-500',
    duration: '2-3 weeks',
    summary: 'Deepen JavaScript mastery for cleaner, scalable app logic.',
    why: 'Advanced JS skills separate copy-paste coding from engineering decisions.',
    musts: [
      'Scope, closures, prototypes, and this',
      'Array methods and functional patterns',
      'Promises, async/await, and error handling',
      'Modules and code organization',
      'Browser storage and performance basics'
    ],
    checklist: [
      { id: 'p2-1', label: 'Rebuild a mini app using modules' },
      { id: 'p2-2', label: 'Implement retry logic for failed requests' },
      { id: 'p2-3', label: 'Use localStorage/sessionStorage intentionally' },
      { id: 'p2-4', label: 'Write custom utility helpers and unit-style checks' }
    ],
    outcome: 'You reason about asynchronous data and architecture with confidence.'
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Git/GitHub/Terminal/Tooling',
    icon: '🔧',
    color: 'from-slate-500 to-gray-700',
    duration: '1-2 weeks',
    summary: 'Adopt team workflows, scripts, and reliable development habits.',
    why: 'Professional software delivery depends on tooling fluency as much as coding.',
    musts: [
      'Branching, merging, rebasing, and pull requests',
      'Conventional commits and readable history',
      'NPM scripts and environment variables',
      'Linting, formatting, and debugging in VS Code'
    ],
    checklist: [
      { id: 'p3-1', label: 'Open first PR with clear commit history' },
      { id: 'p3-2', label: 'Configure ESLint/Prettier in a project' },
      { id: 'p3-3', label: 'Create useful npm scripts for daily workflow' },
      { id: 'p3-4', label: 'Document setup in README and setup guide' }
    ],
    outcome: 'You ship code using collaborative practices and reproducible workflows.'
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'React Basics',
    icon: '⚛️',
    color: 'from-cyan-500 to-blue-500',
    duration: '3 weeks',
    summary: 'Learn component-driven UI, props/state, and routing fundamentals.',
    why: 'React is the frontend backbone of MERN and your main UI productivity tool.',
    musts: [
      'JSX, component composition, and props',
      'useState, useEffect, and derived state',
      'Controlled inputs and form handling',
      'React Router basics and nested layouts',
      'Reusable UI components and state lifting'
    ],
    checklist: [
      { id: 'p4-1', label: 'Build multi-page app with React Router' },
      { id: 'p4-2', label: 'Create reusable form components with validation' },
      { id: 'p4-3', label: 'Implement responsive dashboard layout' },
      { id: 'p4-4', label: 'Use conditional rendering and loading states' },
      { id: 'p4-5', label: 'Refactor into feature-based folder structure' }
    ],
    outcome: 'You can craft maintainable frontend experiences in modern React.'
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Advanced React Ecosystem',
    icon: '🛰️',
    color: 'from-indigo-500 to-brand-500',
    duration: '2-3 weeks',
    summary: 'Add data fetching, animation, and state management patterns.',
    why: 'Production React apps need predictable data flow and polished UX patterns.',
    musts: [
      'TanStack Query for server state',
      'Context patterns and store alternatives',
      'Performance optimization and memoization',
      'Animations with Framer Motion',
      'Error boundaries and fallback UIs'
    ],
    checklist: [
      { id: 'p5-1', label: 'Implement query caching and invalidation' },
      { id: 'p5-2', label: 'Add route transitions with animation' },
      { id: 'p5-3', label: 'Split large components into composable hooks' },
      { id: 'p5-4', label: 'Handle offline/loading/error states elegantly' }
    ],
    outcome: 'You design resilient and delightful frontend systems.'
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Node.js Basics',
    icon: '🟢',
    color: 'from-emerald-500 to-green-600',
    duration: '1-2 weeks',
    summary: 'Understand Node runtime, modules, and backend fundamentals.',
    why: 'Node powers your API and backend business logic in MERN.',
    musts: [
      'Event loop and async I/O basics',
      'File system, paths, and modules',
      'Environment config and process management',
      'API design principles and status codes'
    ],
    checklist: [
      { id: 'p6-1', label: 'Build simple REST API in pure Node/Express' },
      { id: 'p6-2', label: 'Add centralized error handling' },
      { id: 'p6-3', label: 'Use env vars for secrets/config' },
      { id: 'p6-4', label: 'Write reusable utility modules' }
    ],
    outcome: 'You can build and troubleshoot backend services effectively.'
  },
  {
    id: 'phase-7',
    number: 7,
    title: 'Express + REST APIs',
    icon: '🚦',
    color: 'from-amber-500 to-orange-600',
    duration: '2-3 weeks',
    summary: 'Build clean API layers with validation, middleware, and security.',
    why: 'Express architecture quality directly impacts app reliability and speed.',
    musts: [
      'Route/controller/service separation',
      'Input validation with Zod',
      'Auth middleware and protected routes',
      'Rate limiting, CORS, Helmet, and logging',
      'Error contracts and API versioning'
    ],
    checklist: [
      { id: 'p7-1', label: 'Implement v1 API routes with modular structure' },
      { id: 'p7-2', label: 'Use validation middleware in mutating endpoints' },
      { id: 'p7-3', label: 'Add morgan logs and request limits' },
      { id: 'p7-4', label: 'Document endpoints and error responses' }
    ],
    outcome: 'You ship secure APIs with strong maintainability standards.'
  },
  {
    id: 'phase-8',
    number: 8,
    title: 'MongoDB + Mongoose',
    icon: '🗄️',
    color: 'from-lime-500 to-emerald-600',
    duration: '2 weeks',
    summary: 'Model app data, relationships, and queries in MongoDB.',
    why: 'Data modeling is where many MERN projects succeed or collapse.',
    musts: [
      'Schema design and indexing strategy',
      'Validation and model methods',
      'Pagination, filtering, and search',
      'Data lifecycle and migrations'
    ],
    checklist: [
      { id: 'p8-1', label: 'Design normalized user/progress/note schemas' },
      { id: 'p8-2', label: 'Create compound indexes for frequent queries' },
      { id: 'p8-3', label: 'Implement search with safe regex patterns' },
      { id: 'p8-4', label: 'Use lean payloads and projection where needed' }
    ],
    outcome: 'You store and query data efficiently at production scale.'
  },
  {
    id: 'phase-9',
    number: 9,
    title: 'Full MERN Integration',
    icon: '🔗',
    color: 'from-brand-500 to-blue-600',
    duration: '2 weeks',
    summary: 'Connect frontend and backend cleanly with robust API clients.',
    why: 'Integration quality determines the real user experience and DX.',
    musts: [
      'Axios client with interceptors',
      'Global loading/error state handling',
      'Optimistic updates and rollback',
      'Feature flags and guest fallback storage'
    ],
    checklist: [
      { id: 'p9-1', label: 'Create API layer with token refresh handling' },
      { id: 'p9-2', label: 'Implement optimistic progress toggles' },
      { id: 'p9-3', label: 'Support offline guest mode in localStorage' },
      { id: 'p9-4', label: 'Add toast feedback for async operations' }
    ],
    outcome: 'You build seamless full-stack experiences with resilient data flow.'
  },
  {
    id: 'phase-10',
    number: 10,
    title: 'Auth/Authorization/Security',
    icon: '🛡️',
    color: 'from-red-500 to-rose-600',
    duration: '2 weeks',
    summary: 'Implement secure auth with token rotation and protected data.',
    why: 'Security mistakes are expensive; safe defaults are non-negotiable.',
    musts: [
      'Access + refresh token strategy',
      'httpOnly cookies and CSRF-aware settings',
      'Password hashing and credential flow',
      'RBAC ideas and secure API boundaries',
      'Rate limiting and abuse prevention'
    ],
    checklist: [
      { id: 'p10-1', label: 'Add register/login/refresh/logout endpoints' },
      { id: 'p10-2', label: 'Protect routes with JWT middleware' },
      { id: 'p10-3', label: 'Rotate refresh token on refresh' },
      { id: 'p10-4', label: 'Audit CORS and cookie security settings' }
    ],
    outcome: 'You can build and defend authentication flows in production apps.'
  },
  {
    id: 'phase-11',
    number: 11,
    title: 'Testing',
    icon: '🧪',
    color: 'from-teal-500 to-cyan-600',
    duration: '2 weeks',
    summary: 'Use tests to ship faster with confidence and fewer regressions.',
    why: 'Testable architecture improves maintainability and product velocity.',
    musts: [
      'Unit tests for utilities and logic',
      'API integration tests',
      'Component tests for critical flows',
      'Test data and environment strategy'
    ],
    checklist: [
      { id: 'p11-1', label: 'Add tests for auth and progress workflows' },
      { id: 'p11-2', label: 'Mock API calls in frontend tests' },
      { id: 'p11-3', label: 'Set coverage thresholds for key modules' },
      { id: 'p11-4', label: 'Integrate test script in CI pipeline' }
    ],
    outcome: 'You release with confidence and catch bugs before users do.'
  },
  {
    id: 'phase-12',
    number: 12,
    title: 'Deployment & DevOps Basics',
    icon: '🚀',
    color: 'from-sky-500 to-indigo-600',
    duration: '1-2 weeks',
    summary: 'Deploy full-stack apps with environment management and observability.',
    why: 'A deployed app is where engineering skills become portfolio proof.',
    musts: [
      'Frontend/backend deployment targets',
      'Environment-specific config and secrets',
      'Basic logging and uptime checks',
      'Domain, HTTPS, and release process'
    ],
    checklist: [
      { id: 'p12-1', label: 'Deploy frontend and backend separately' },
      { id: 'p12-2', label: 'Configure CORS for production domains' },
      { id: 'p12-3', label: 'Set up health endpoint monitoring' },
      { id: 'p12-4', label: 'Document rollback and backup strategy' }
    ],
    outcome: 'You can take projects from local machine to live internet safely.'
  },
  {
    id: 'phase-13',
    number: 13,
    title: 'Industry Best Practices',
    icon: '🏛️',
    color: 'from-purple-500 to-brand-700',
    duration: '1-2 weeks',
    summary: 'Adopt architecture and collaboration patterns used in real teams.',
    why: 'Professional code quality unlocks interviews, trust, and scalability.',
    musts: [
      'Code review and PR standards',
      'Clean architecture and separation of concerns',
      'Observability and instrumentation basics',
      'Documentation and onboarding quality'
    ],
    checklist: [
      { id: 'p13-1', label: 'Create architecture decision records for major choices' },
      { id: 'p13-2', label: 'Standardize lint/format/pre-commit flow' },
      { id: 'p13-3', label: 'Improve error messages and user-facing fallbacks' },
      { id: 'p13-4', label: 'Write contributor docs and issue templates' }
    ],
    outcome: 'Your projects look and feel like professional production software.'
  },
  {
    id: 'phase-14',
    number: 14,
    title: 'Capstone Project',
    icon: '🏆',
    color: 'from-emerald-500 to-teal-600',
    duration: '3-4 weeks',
    summary: 'Build one flagship product that demonstrates end-to-end MERN mastery.',
    why: 'A capstone is the strongest proof of capability for jobs and clients.',
    musts: [
      'Product scope, requirements, and milestones',
      'Polished UX with responsive performance',
      'Secure auth and production deployment',
      'Testing, docs, and portfolio presentation',
      'Analytics and usage insights'
    ],
    checklist: [
      { id: 'p14-1', label: 'Define MVP and success metrics' },
      { id: 'p14-2', label: 'Ship weekly incremental releases' },
      { id: 'p14-3', label: 'Collect user feedback and iterate' },
      { id: 'p14-4', label: 'Create case study with architecture diagrams' },
      { id: 'p14-5', label: 'Publish demo video and walkthrough' }
    ],
    outcome: 'You finish with a portfolio-ready product that opens career doors.'
  },
  {
    id: 'phase-15',
    number: 15,
    title: 'Beyond MERN - Advanced',
    icon: '🌌',
    color: 'from-blue-600 to-brand-700',
    duration: 'ongoing',
    summary: 'Expand into specialization, scale, and adjacent modern technologies.',
    why: 'Long-term growth comes from depth plus strategic breadth.',
    musts: [
      'TypeScript across full stack',
      'System design and caching strategies',
      'Microservices and event-driven patterns',
      'Real-time architecture and queues',
      'AI features and agentic UX patterns'
    ],
    checklist: [
      { id: 'p15-1', label: 'Migrate one project to TypeScript' },
      { id: 'p15-2', label: 'Add Redis caching to API bottlenecks' },
      { id: 'p15-3', label: 'Design event-driven workflow with queues' },
      { id: 'p15-4', label: 'Implement real-time collaboration feature' },
      { id: 'p15-5', label: 'Prototype AI-assisted product experience' }
    ],
    outcome: 'You evolve from MERN developer to full product engineer.'
  }
];

export const totalChecklistItems = phases.reduce(
  (total, phase) => total + phase.checklist.length,
  0
);

export function phaseById(id) {
  return phases.find((phase) => phase.id === id);
}
