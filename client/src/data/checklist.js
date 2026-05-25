export const checklistSections = [
  {
    category: 'Frontend',
    icon: '🎨',
    items: [
      { id: 'cl-fe-1', label: 'Semantic HTML structure', tier: 'must' },
      { id: 'cl-fe-2', label: 'Responsive layouts with Flexbox/Grid', tier: 'must' },
      { id: 'cl-fe-3', label: 'Accessible keyboard navigation', tier: 'must' },
      { id: 'cl-fe-4', label: 'Form validation and UX states', tier: 'must' },
      { id: 'cl-fe-5', label: 'Client-side routing patterns', tier: 'good' },
      { id: 'cl-fe-6', label: 'Code splitting and lazy loading', tier: 'good' },
      { id: 'cl-fe-7', label: 'Animation and micro-interactions', tier: 'optional' },
      { id: 'cl-fe-8', label: 'PWA/offline experience basics', tier: 'optional' }
    ]
  },
  {
    category: 'Backend',
    icon: '⚙️',
    items: [
      { id: 'cl-be-1', label: 'Express app structure by feature', tier: 'must' },
      { id: 'cl-be-2', label: 'RESTful route conventions', tier: 'must' },
      { id: 'cl-be-3', label: 'Request validation with Zod', tier: 'must' },
      { id: 'cl-be-4', label: 'Centralized error handling', tier: 'must' },
      { id: 'cl-be-5', label: 'Pagination/filtering/search', tier: 'good' },
      { id: 'cl-be-6', label: 'API versioning strategy', tier: 'good' },
      { id: 'cl-be-7', label: 'Background jobs/queues', tier: 'optional' },
      { id: 'cl-be-8', label: 'Webhook ingestion patterns', tier: 'optional' }
    ]
  },
  {
    category: 'Database',
    icon: '🗄️',
    items: [
      { id: 'cl-db-1', label: 'Mongoose schema validation', tier: 'must' },
      { id: 'cl-db-2', label: 'Indexes for common queries', tier: 'must' },
      { id: 'cl-db-3', label: 'Reference vs embed decisions', tier: 'must' },
      { id: 'cl-db-4', label: 'Migrations or seed strategy', tier: 'must' },
      { id: 'cl-db-5', label: 'Aggregation pipelines', tier: 'good' },
      { id: 'cl-db-6', label: 'Data retention policy', tier: 'good' },
      { id: 'cl-db-7', label: 'Backups and restore drills', tier: 'optional' },
      { id: 'cl-db-8', label: 'Read/write performance profiling', tier: 'optional' }
    ]
  },
  {
    category: 'Auth/Security',
    icon: '🛡️',
    items: [
      { id: 'cl-sec-1', label: 'Password hashing with bcrypt', tier: 'must' },
      { id: 'cl-sec-2', label: 'JWT access + refresh rotation', tier: 'must' },
      { id: 'cl-sec-3', label: 'httpOnly cookie configuration', tier: 'must' },
      { id: 'cl-sec-4', label: 'Rate limiting and Helmet setup', tier: 'must' },
      { id: 'cl-sec-5', label: 'CORS allowlist by environment', tier: 'good' },
      { id: 'cl-sec-6', label: 'Input sanitization checks', tier: 'good' },
      { id: 'cl-sec-7', label: 'Security headers audit', tier: 'optional' },
      { id: 'cl-sec-8', label: 'Threat modeling session', tier: 'optional' }
    ]
  },
  {
    category: 'Testing',
    icon: '🧪',
    items: [
      { id: 'cl-test-1', label: 'Unit tests for business logic', tier: 'must' },
      { id: 'cl-test-2', label: 'Integration tests for auth', tier: 'must' },
      { id: 'cl-test-3', label: 'Component tests for critical UI', tier: 'must' },
      { id: 'cl-test-4', label: 'Test data isolation strategy', tier: 'must' },
      { id: 'cl-test-5', label: 'Coverage thresholds configured', tier: 'good' },
      { id: 'cl-test-6', label: 'E2E smoke suite', tier: 'good' },
      { id: 'cl-test-7', label: 'Visual regression checks', tier: 'optional' },
      { id: 'cl-test-8', label: 'Performance test baseline', tier: 'optional' }
    ]
  },
  {
    category: 'Deployment',
    icon: '🚀',
    items: [
      { id: 'cl-deploy-1', label: 'Environment variable mapping', tier: 'must' },
      { id: 'cl-deploy-2', label: 'Frontend and backend deployed', tier: 'must' },
      { id: 'cl-deploy-3', label: 'Health checks configured', tier: 'must' },
      { id: 'cl-deploy-4', label: 'Error logging in production', tier: 'must' },
      { id: 'cl-deploy-5', label: 'CI pipeline for build/test', tier: 'good' },
      { id: 'cl-deploy-6', label: 'Domain + HTTPS setup', tier: 'good' },
      { id: 'cl-deploy-7', label: 'Blue/green deployment strategy', tier: 'optional' },
      { id: 'cl-deploy-8', label: 'Automated rollback hooks', tier: 'optional' }
    ]
  },
  {
    category: 'Architecture & System Design',
    icon: '🏗️',
    items: [
      { id: 'cl-arch-1', label: 'Feature-based folder architecture', tier: 'must' },
      { id: 'cl-arch-2', label: 'Separation of concerns enforced', tier: 'must' },
      { id: 'cl-arch-3', label: 'API contracts documented', tier: 'must' },
      { id: 'cl-arch-4', label: 'Caching opportunities identified', tier: 'must' },
      { id: 'cl-arch-5', label: 'Scalability bottleneck review', tier: 'good' },
      { id: 'cl-arch-6', label: 'Queue/event pattern prototype', tier: 'good' },
      { id: 'cl-arch-7', label: 'Rate-control strategy by feature', tier: 'optional' },
      { id: 'cl-arch-8', label: 'Multi-region thought exercise', tier: 'optional' }
    ]
  },
  {
    category: 'Tooling & Collaboration',
    icon: '🔧',
    items: [
      { id: 'cl-tool-1', label: 'ESLint + Prettier integrated', tier: 'must' },
      { id: 'cl-tool-2', label: 'Readable README and setup docs', tier: 'must' },
      { id: 'cl-tool-3', label: 'Commit conventions followed', tier: 'must' },
      { id: 'cl-tool-4', label: 'Pull request checklist used', tier: 'must' },
      { id: 'cl-tool-5', label: 'Issue templates configured', tier: 'good' },
      { id: 'cl-tool-6', label: 'Code review etiquette practiced', tier: 'good' },
      { id: 'cl-tool-7', label: 'Changelog automation', tier: 'optional' },
      { id: 'cl-tool-8', label: 'Contributor onboarding guide', tier: 'optional' }
    ]
  },
  {
    category: 'Specialization',
    icon: '🎯',
    items: [
      { id: 'cl-spec-1', label: 'Choose one career track', tier: 'must' },
      { id: 'cl-spec-2', label: 'Build one niche project deeply', tier: 'must' },
      { id: 'cl-spec-3', label: 'Publish technical case study', tier: 'must' },
      { id: 'cl-spec-4', label: 'Create interview-ready portfolio', tier: 'must' },
      { id: 'cl-spec-5', label: 'Contribute to open source', tier: 'good' },
      { id: 'cl-spec-6', label: 'Speak/write about your learning', tier: 'good' },
      { id: 'cl-spec-7', label: 'Mentor a junior learner', tier: 'optional' },
      { id: 'cl-spec-8', label: 'Build product experiments monthly', tier: 'optional' }
    ]
  }
];

export const allChecklistIds = checklistSections.flatMap((section) =>
  section.items.map((item) => item.id)
);
