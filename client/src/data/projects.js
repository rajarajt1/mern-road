export const levels = ['Beginner', 'Frontend', 'Backend', 'MERN', 'Advanced'];

export const stacks = [
  'HTML/CSS/JS',
  'React',
  'Node/Express',
  'MongoDB',
  'Socket.IO',
  'Redis',
  'Docker'
];

export const projects = [
  { id: 'pr1', title: 'Calculator', level: 'Beginner', stack: 'HTML/CSS/JS', difficulty: 1, time: '4h', skills: ['DOM', 'events', 'state'], features: ['Keyboard input', 'History panel', 'Error handling'] },
  { id: 'pr2', title: 'Todo App', level: 'Beginner', stack: 'HTML/CSS/JS', difficulty: 1, time: '6h', skills: ['CRUD', 'localStorage', 'filtering'], features: ['Tags', 'Due dates', 'Persisted tasks'] },
  { id: 'pr3', title: 'Weather Dashboard', level: 'Beginner', stack: 'HTML/CSS/JS', difficulty: 2, time: '8h', skills: ['API calls', 'async', 'UI states'], features: ['Current weather', '5-day forecast', 'Search history'] },
  { id: 'pr4', title: 'Movie Finder', level: 'Frontend', stack: 'React', difficulty: 2, time: '1d', skills: ['React hooks', 'debounce', 'routing'], features: ['Search', 'Details page', 'Favorites'] },
  { id: 'pr5', title: 'Kanban Board', level: 'Frontend', stack: 'React', difficulty: 3, time: '2d', skills: ['drag-drop', 'component design', 'state'], features: ['Columns', 'Card reorder', 'Filters'] },
  { id: 'pr6', title: 'GitHub Explorer', level: 'Frontend', stack: 'React', difficulty: 3, time: '2d', skills: ['TanStack Query', 'pagination', 'charts'], features: ['Repo search', 'Stars chart', 'User profiles'] },
  { id: 'pr7', title: 'Spotify UI Clone', level: 'Frontend', stack: 'React', difficulty: 3, time: '3d', skills: ['responsive UI', 'audio API', 'theming'], features: ['Player controls', 'Playlist view', 'Dark/light themes'] },
  { id: 'pr8', title: 'Expense Tracker', level: 'Frontend', stack: 'React', difficulty: 2, time: '1d', skills: ['forms', 'validation', 'charts'], features: ['Transactions', 'Category stats', 'Monthly trends'] },
  { id: 'pr9', title: 'Portfolio CMS Frontend', level: 'Frontend', stack: 'React', difficulty: 3, time: '2d', skills: ['auth guards', 'editor UI', 'state'], features: ['Draft mode', 'Preview', 'Publish flow'] },
  { id: 'pr10', title: 'URL Shortener API', level: 'Backend', stack: 'Node/Express', difficulty: 2, time: '1d', skills: ['REST', 'validation', 'redirects'], features: ['Short links', 'Expiry', 'Click tracking'] },
  { id: 'pr11', title: 'Notes API with Auth', level: 'Backend', stack: 'Node/Express', difficulty: 3, time: '2d', skills: ['JWT', 'middleware', 'MongoDB'], features: ['Auth', 'Protected CRUD', 'Search'] },
  { id: 'pr12', title: 'Blog API', level: 'Backend', stack: 'Node/Express', difficulty: 3, time: '2d', skills: ['pagination', 'relations', 'roles'], features: ['Posts/comments', 'Draft/publish', 'Role checks'] },
  { id: 'pr13', title: 'File Upload API', level: 'Backend', stack: 'Node/Express', difficulty: 3, time: '1d', skills: ['multipart', 'security', 'storage'], features: ['Upload endpoint', 'Image resize', 'Signed URLs'] },
  { id: 'pr14', title: 'BullMQ Queue Worker', level: 'Backend', stack: 'Node/Express', difficulty: 4, time: '2d', skills: ['queues', 'Redis', 'background jobs'], features: ['Retry policies', 'Delayed jobs', 'Dashboard metrics'] },
  { id: 'pr15', title: 'Email Automation Service', level: 'Backend', stack: 'Node/Express', difficulty: 3, time: '2d', skills: ['cron', 'templating', 'observability'], features: ['Scheduled sends', 'Template variables', 'Delivery logs'] },
  { id: 'pr16', title: 'MERN Multi-User Notes Platform', level: 'MERN', stack: 'React + Node/Express + MongoDB', difficulty: 4, time: '4d', skills: ['full-stack auth', 'query caching', 'RBAC'], features: ['Shared notes', 'Labels', 'Activity log'] },
  { id: 'pr17', title: 'MERN Blog Platform', level: 'MERN', stack: 'React + Node/Express + MongoDB', difficulty: 4, time: '5d', skills: ['SSR-like UX', 'editor', 'SEO'], features: ['Rich editor', 'Comments', 'Admin panel'] },
  { id: 'pr18', title: 'MERN Ecommerce Store', level: 'MERN', stack: 'React + Node/Express + MongoDB', difficulty: 5, time: '7d', skills: ['payments', 'cart', 'inventory'], features: ['Checkout', 'Orders', 'Product search'] },
  { id: 'pr19', title: 'Admin Dashboard Suite', level: 'MERN', stack: 'React + Node/Express + MongoDB', difficulty: 4, time: '4d', skills: ['analytics', 'permissions', 'tables'], features: ['KPI charts', 'Audit log', 'Role matrix'] },
  { id: 'pr20', title: 'Task Manager Pro', level: 'MERN', stack: 'React + Node/Express + MongoDB', difficulty: 4, time: '4d', skills: ['real-time updates', 'filters', 'performance'], features: ['Kanban + list', 'Deadlines', 'Notifications'] },
  { id: 'pr21', title: 'Learning Management System', level: 'MERN', stack: 'React + Node/Express + MongoDB', difficulty: 5, time: '8d', skills: ['video delivery', 'progress tracking', 'subscriptions'], features: ['Course builder', 'Quizzes', 'Certificates'] },
  { id: 'pr22', title: 'Chat App (Socket.IO)', level: 'MERN', stack: 'React + Node/Express + MongoDB + Socket.IO', difficulty: 4, time: '4d', skills: ['websockets', 'rooms', 'presence'], features: ['Typing indicators', 'Unread count', 'File sharing'] },
  { id: 'pr23', title: 'Booking Platform', level: 'MERN', stack: 'React + Node/Express + MongoDB', difficulty: 4, time: '5d', skills: ['calendar logic', 'availability', 'transactions'], features: ['Slot booking', 'Payments', 'Reminders'] },
  { id: 'pr24', title: 'SaaS Multi-Tenant Starter', level: 'Advanced', stack: 'React + Node/Express + MongoDB', difficulty: 5, time: '10d', skills: ['tenant isolation', 'billing', 'feature flags'], features: ['Tenant switch', 'Plans', 'Usage limits'] },
  { id: 'pr25', title: 'CRM Platform', level: 'Advanced', stack: 'React + Node/Express + MongoDB', difficulty: 5, time: '9d', skills: ['pipelines', 'automation', 'reporting'], features: ['Lead stages', 'Email timeline', 'Forecast board'] },
  { id: 'pr26', title: 'Social Platform', level: 'Advanced', stack: 'React + Node/Express + MongoDB', difficulty: 5, time: '10d', skills: ['feeds', 'ranking', 'moderation'], features: ['Follow graph', 'Reactions', 'Moderation queue'] },
  { id: 'pr27', title: 'Job Portal', level: 'Advanced', stack: 'React + Node/Express + MongoDB', difficulty: 4, time: '6d', skills: ['search indexing', 'forms', 'notifications'], features: ['Job posts', 'Applications', 'Saved jobs'] },
  { id: 'pr28', title: 'Marketplace Platform', level: 'Advanced', stack: 'React + Node/Express + MongoDB', difficulty: 5, time: '9d', skills: ['payments escrow', 'ratings', 'fraud checks'], features: ['Seller stores', 'Checkout', 'Dispute handling'] },
  { id: 'pr29', title: 'Realtime Whiteboard', level: 'Advanced', stack: 'React + Node/Express + Socket.IO', difficulty: 5, time: '7d', skills: ['canvas', 'sync', 'state snapshots'], features: ['Live cursors', 'Undo/redo', 'Room permissions'] },
  { id: 'pr30', title: 'Observability Dashboard', level: 'Advanced', stack: 'React + Node/Express + MongoDB', difficulty: 4, time: '5d', skills: ['metrics', 'alerts', 'charts'], features: ['Error stream', 'Latency trends', 'Custom alerts'] },
  { id: 'pr31', title: 'AI Support Copilot', level: 'Advanced', stack: 'React + Node/Express + MongoDB', difficulty: 5, time: '8d', skills: ['LLM integration', 'prompting', 'tool orchestration'], features: ['Context retrieval', 'Thread history', 'Agent actions'] }
];
