export const resources = [
  {
    icon: '📘',
    category: 'Foundations',
    items: [
      { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/', type: 'docs', tier: 'free' },
      { name: 'The Odin Project', url: 'https://www.theodinproject.com/', type: 'course', tier: 'free' },
      { name: 'javascript.info', url: 'https://javascript.info/', type: 'interactive', tier: 'free' },
      { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/', type: 'practice', tier: 'free' }
    ]
  },
  {
    icon: '🐙',
    category: 'Git/GitHub',
    items: [
      { name: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2', type: 'book', tier: 'free' },
      { name: 'GitHub Skills', url: 'https://skills.github.com/', type: 'interactive', tier: 'free' },
      { name: 'Atlassian Git Tutorials', url: 'https://www.atlassian.com/git/tutorials', type: 'tutorial', tier: 'free' },
      { name: 'Oh My Git!', url: 'https://ohmygit.org/', type: 'practice', tier: 'free' }
    ]
  },
  {
    icon: '⚛️',
    category: 'React',
    items: [
      { name: 'React Docs', url: 'https://react.dev/', type: 'docs', tier: 'free' },
      { name: 'Epic React', url: 'https://epicreact.dev/', type: 'course', tier: 'paid' },
      { name: 'Josh W Comeau Blog', url: 'https://www.joshwcomeau.com/', type: 'blog', tier: 'freemium' },
      { name: 'React Router Docs', url: 'https://reactrouter.com/en/main', type: 'docs', tier: 'free' }
    ]
  },
  {
    icon: '🟦',
    category: 'TypeScript',
    items: [
      { name: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/', type: 'docs', tier: 'free' },
      { name: 'Total TypeScript', url: 'https://www.totaltypescript.com/', type: 'course', tier: 'paid' },
      { name: 'Type Challenges', url: 'https://github.com/type-challenges/type-challenges', type: 'github', tier: 'free' },
      { name: 'TS for JS Devs', url: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html', type: 'tutorial', tier: 'free' }
    ]
  },
  {
    icon: '🧩',
    category: 'State/Forms/Data',
    items: [
      { name: 'TanStack Query', url: 'https://tanstack.com/query/latest', type: 'docs', tier: 'free' },
      { name: 'Zustand', url: 'https://zustand-demo.pmnd.rs/', type: 'docs', tier: 'free' },
      { name: 'React Hook Form', url: 'https://react-hook-form.com/', type: 'docs', tier: 'free' },
      { name: 'Zod', url: 'https://zod.dev/', type: 'docs', tier: 'free' }
    ]
  },
  {
    icon: '▲',
    category: 'Next.js',
    items: [
      { name: 'Next.js Docs', url: 'https://nextjs.org/docs', type: 'docs', tier: 'free' },
      { name: 'Next.js Learn', url: 'https://nextjs.org/learn', type: 'interactive', tier: 'free' },
      { name: 'Vercel Templates', url: 'https://vercel.com/templates', type: 'github', tier: 'free' },
      { name: 'Lee Robinson YouTube', url: 'https://www.youtube.com/@leerob', type: 'youtube', tier: 'free' }
    ]
  },
  {
    icon: '🟢',
    category: 'Node/Express',
    items: [
      { name: 'Node.js Docs', url: 'https://nodejs.org/en/docs', type: 'docs', tier: 'free' },
      { name: 'Express Docs', url: 'https://expressjs.com/', type: 'docs', tier: 'free' },
      { name: 'Node Best Practices', url: 'https://github.com/goldbergyoni/nodebestpractices', type: 'github', tier: 'free' },
      { name: 'REST API Design Guide', url: 'https://restfulapi.net/', type: 'blog', tier: 'free' }
    ]
  },
  {
    icon: '🍃',
    category: 'MongoDB',
    items: [
      { name: 'MongoDB Docs', url: 'https://www.mongodb.com/docs/', type: 'docs', tier: 'free' },
      { name: 'Mongoose Docs', url: 'https://mongoosejs.com/docs/', type: 'docs', tier: 'free' },
      { name: 'MongoDB University', url: 'https://learn.mongodb.com/', type: 'course', tier: 'free' },
      { name: 'Aggregation Pipeline Builder', url: 'https://www.mongodb.com/products/compass', type: 'interactive', tier: 'free' }
    ]
  },
  {
    icon: '💬',
    category: 'Real-Time',
    items: [
      { name: 'Socket.IO Docs', url: 'https://socket.io/docs/v4/', type: 'docs', tier: 'free' },
      { name: 'WebSocket MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', type: 'docs', tier: 'free' },
      { name: 'Ably Realtime Guides', url: 'https://ably.com/docs', type: 'tutorial', tier: 'freemium' },
      { name: 'Pusher Channels', url: 'https://pusher.com/channels', type: 'docs', tier: 'freemium' }
    ]
  },
  {
    icon: '🧠',
    category: 'Redis/Queues',
    items: [
      { name: 'Redis Docs', url: 'https://redis.io/docs/latest/', type: 'docs', tier: 'free' },
      { name: 'BullMQ Docs', url: 'https://docs.bullmq.io/', type: 'docs', tier: 'free' },
      { name: 'Upstash Redis', url: 'https://upstash.com/docs', type: 'docs', tier: 'freemium' },
      { name: 'Queue Patterns', url: 'https://www.patterns.dev/posts/queueing/', type: 'blog', tier: 'free' }
    ]
  },
  {
    icon: '✅',
    category: 'Testing',
    items: [
      { name: 'Jest Docs', url: 'https://jestjs.io/docs/getting-started', type: 'docs', tier: 'free' },
      { name: 'Vitest Docs', url: 'https://vitest.dev/guide/', type: 'docs', tier: 'free' },
      { name: 'Testing Library', url: 'https://testing-library.com/', type: 'docs', tier: 'free' },
      { name: 'Playwright', url: 'https://playwright.dev/', type: 'docs', tier: 'free' }
    ]
  },
  {
    icon: '🐳',
    category: 'Docker/Linux/Nginx',
    items: [
      { name: 'Docker Docs', url: 'https://docs.docker.com/', type: 'docs', tier: 'free' },
      { name: 'Linux Journey', url: 'https://linuxjourney.com/', type: 'interactive', tier: 'free' },
      { name: 'Nginx Admin Guide', url: 'https://docs.nginx.com/nginx/admin-guide/', type: 'docs', tier: 'free' },
      { name: 'KodeKloud Docker Course', url: 'https://kodekloud.com/courses/docker-for-the-absolute-beginner/', type: 'course', tier: 'paid' }
    ]
  },
  {
    icon: '🔁',
    category: 'CI/CD',
    items: [
      { name: 'GitHub Actions Docs', url: 'https://docs.github.com/actions', type: 'docs', tier: 'free' },
      { name: 'Render Deploy Docs', url: 'https://render.com/docs', type: 'docs', tier: 'free' },
      { name: 'Railway Docs', url: 'https://docs.railway.app/', type: 'docs', tier: 'free' },
      { name: 'Vercel Deploy Docs', url: 'https://vercel.com/docs/deployments', type: 'docs', tier: 'free' }
    ]
  },
  {
    icon: '🏗️',
    category: 'System Design',
    items: [
      { name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'github', tier: 'free' },
      { name: 'Designing Data-Intensive Applications', url: 'https://dataintensive.net/', type: 'book', tier: 'paid' },
      { name: 'ByteByteGo', url: 'https://bytebytego.com/', type: 'course', tier: 'paid' },
      { name: 'High Scalability', url: 'http://highscalability.com/', type: 'blog', tier: 'free' }
    ]
  },
  {
    icon: '🛡️',
    category: 'Security',
    items: [
      { name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', type: 'docs', tier: 'free' },
      { name: 'Web Security Academy', url: 'https://portswigger.net/web-security', type: 'interactive', tier: 'free' },
      { name: 'Helmet.js', url: 'https://helmetjs.github.io/', type: 'docs', tier: 'free' },
      { name: 'Auth0 Security Blog', url: 'https://auth0.com/blog/topics/security/', type: 'blog', tier: 'free' }
    ]
  },
  {
    icon: '🤖',
    category: 'AI App Development',
    items: [
      { name: 'OpenAI API Docs', url: 'https://platform.openai.com/docs', type: 'docs', tier: 'freemium' },
      { name: 'Vercel AI SDK', url: 'https://sdk.vercel.ai/docs', type: 'docs', tier: 'free' },
      { name: 'LangChain JS Docs', url: 'https://js.langchain.com/docs/', type: 'docs', tier: 'free' },
      { name: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai/', type: 'tutorial', tier: 'free' }
    ]
  },
  {
    icon: '📱',
    category: 'React Native',
    items: [
      { name: 'React Native Docs', url: 'https://reactnative.dev/docs/getting-started', type: 'docs', tier: 'free' },
      { name: 'Expo Docs', url: 'https://docs.expo.dev/', type: 'docs', tier: 'free' },
      { name: 'React Native School', url: 'https://www.reactnativeschool.com/', type: 'blog', tier: 'freemium' },
      { name: 'EAS Build', url: 'https://docs.expo.dev/build/introduction/', type: 'tutorial', tier: 'free' }
    ]
  },
  {
    icon: '🪺',
    category: 'NestJS',
    items: [
      { name: 'NestJS Docs', url: 'https://docs.nestjs.com/', type: 'docs', tier: 'free' },
      { name: 'NestJS Fundamentals Course', url: 'https://courses.nestjs.com/', type: 'course', tier: 'paid' },
      { name: 'nestjs/typescript-starter', url: 'https://github.com/nestjs/typescript-starter', type: 'github', tier: 'free' },
      { name: 'NestJS Microservices', url: 'https://docs.nestjs.com/microservices/basics', type: 'tutorial', tier: 'free' }
    ]
  },
  {
    icon: '🖥️',
    category: 'Self-Hosting/Proxmox',
    items: [
      { name: 'Proxmox Wiki', url: 'https://pve.proxmox.com/wiki/Main_Page', type: 'docs', tier: 'free' },
      { name: 'LinuxServer.io', url: 'https://docs.linuxserver.io/', type: 'docs', tier: 'free' },
      { name: 'Caddy Docs', url: 'https://caddyserver.com/docs/', type: 'docs', tier: 'free' },
      { name: 'Cloudflare Tunnel', url: 'https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/', type: 'tutorial', tier: 'free' }
    ]
  }
];
