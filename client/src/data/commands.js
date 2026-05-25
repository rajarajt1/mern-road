export const commandGroups = [
  {
    category: 'Git Essentials',
    icon: 'GitBranch',
    commands: [
      { cmd: 'git init', desc: 'Initialize repository' },
      { cmd: 'git clone <url>', desc: 'Clone remote repository' },
      { cmd: 'git status', desc: 'Check working tree status' },
      { cmd: 'git add .', desc: 'Stage all tracked changes' },
      { cmd: 'git commit -m "feat: message"', desc: 'Create commit with message' },
      { cmd: 'git branch -M main', desc: 'Rename current branch to main' },
      { cmd: 'git checkout -b feature/auth', desc: 'Create and switch branch' },
      { cmd: 'git pull --rebase origin main', desc: 'Pull latest with rebase' },
      { cmd: 'git push -u origin feature/auth', desc: 'Push branch and track upstream' },
      { cmd: 'git log --oneline --graph --decorate --all', desc: 'View concise commit graph' }
    ]
  },
  {
    category: 'npm/pnpm',
    icon: 'Package',
    commands: [
      { cmd: 'npm init -y', desc: 'Create package.json quickly' },
      { cmd: 'npm install <pkg>', desc: 'Install runtime dependency' },
      { cmd: 'npm install -D <pkg>', desc: 'Install dev dependency' },
      { cmd: 'npm uninstall <pkg>', desc: 'Remove dependency' },
      { cmd: 'npm run dev', desc: 'Run development script' },
      { cmd: 'npm run build', desc: 'Build production output' },
      { cmd: 'npm audit fix', desc: 'Attempt vulnerability fixes' },
      { cmd: 'pnpm install', desc: 'Install deps with pnpm' },
      { cmd: 'pnpm dlx <tool>', desc: 'Run tool once without global install' }
    ]
  },
  {
    category: 'Node.js',
    icon: 'Server',
    commands: [
      { cmd: 'node -v', desc: 'Show Node.js version' },
      { cmd: 'node src/index.js', desc: 'Run entry script directly' },
      { cmd: 'node --watch src/index.js', desc: 'Run with native watch mode' },
      { cmd: 'node --env-file=.env src/index.js', desc: 'Run with env file' },
      { cmd: 'npx nodemon src/index.js', desc: 'Run server with nodemon' },
      { cmd: 'node -e "console.log(process.env.NODE_ENV)"', desc: 'Execute inline script' },
      { cmd: 'npm pkg set type=module', desc: 'Enable ESM in package.json' },
      { cmd: 'node --inspect src/index.js', desc: 'Start with debugger enabled' },
      { cmd: 'node --trace-warnings src/index.js', desc: 'Trace warnings for debugging' }
    ]
  },
  {
    category: 'MongoDB',
    icon: 'Database',
    commands: [
      { cmd: 'mongosh', desc: 'Open Mongo shell' },
      { cmd: 'show dbs', desc: 'List all databases' },
      { cmd: 'use mern-study-site', desc: 'Switch database context' },
      { cmd: 'db.createCollection("notes")', desc: 'Create a collection' },
      { cmd: 'db.notes.find().pretty()', desc: 'Query documents with formatting' },
      { cmd: 'db.notes.countDocuments()', desc: 'Count all documents' },
      { cmd: 'db.notes.createIndex({ user: 1, updatedAt: -1 })', desc: 'Create compound index' },
      { cmd: 'db.notes.deleteMany({})', desc: 'Delete matching documents' },
      { cmd: 'mongod --dbpath ./data/db', desc: 'Run local MongoDB server manually' }
    ]
  },
  {
    category: 'Docker',
    icon: 'Container',
    commands: [
      { cmd: 'docker --version', desc: 'Check Docker installation' },
      { cmd: 'docker build -t mern-study-site .', desc: 'Build image from Dockerfile' },
      { cmd: 'docker run -p 5000:5000 mern-study-site', desc: 'Run container and expose port' },
      { cmd: 'docker ps', desc: 'List running containers' },
      { cmd: 'docker stop <container-id>', desc: 'Stop container' },
      { cmd: 'docker compose up -d', desc: 'Start services in background' },
      { cmd: 'docker compose logs -f api', desc: 'Tail service logs' },
      { cmd: 'docker exec -it <container-id> sh', desc: 'Open shell in container' },
      { cmd: 'docker system prune -f', desc: 'Clean unused Docker artifacts' }
    ]
  },
  {
    category: 'Linux/Terminal',
    icon: 'Terminal',
    commands: [
      { cmd: 'pwd', desc: 'Print current directory' },
      { cmd: 'ls -la', desc: 'List files with details' },
      { cmd: 'mkdir -p src/{controllers,routes,models}', desc: 'Create nested folders' },
      { cmd: 'cp .env.example .env', desc: 'Copy env template' },
      { cmd: 'cat .env', desc: 'Print env file' },
      { cmd: 'grep -R "JWT" .', desc: 'Search recursively for JWT references' },
      { cmd: 'lsof -i :5000', desc: 'Check process using port 5000' },
      { cmd: 'kill -9 <pid>', desc: 'Force kill process' },
      { cmd: 'chmod +x scripts/deploy.sh', desc: 'Make script executable' },
      { cmd: 'tail -f server.log', desc: 'Stream appended log lines' }
    ]
  },
  {
    category: 'SSH/Deploy',
    icon: 'Cloud',
    commands: [
      { cmd: 'ssh-keygen -t ed25519 -C "you@example.com"', desc: 'Generate SSH key pair' },
      { cmd: 'ssh-add ~/.ssh/id_ed25519', desc: 'Add key to SSH agent' },
      { cmd: 'ssh user@server-ip', desc: 'Connect to remote server' },
      { cmd: 'scp -r ./dist user@server:/var/www/app', desc: 'Copy build artifacts' },
      { cmd: 'rsync -avz ./ user@server:/srv/app', desc: 'Sync project files efficiently' },
      { cmd: 'pm2 start src/index.js --name api', desc: 'Run API with PM2' },
      { cmd: 'pm2 logs api', desc: 'View PM2 logs for app' },
      { cmd: 'pm2 save && pm2 startup', desc: 'Persist PM2 process on reboot' },
      { cmd: 'curl -I https://yourdomain.com/api/v1/health', desc: 'Check deployment health endpoint' }
    ]
  },
  {
    category: 'Vite/React',
    icon: 'Rocket',
    commands: [
      { cmd: 'npm create vite@latest client -- --template react', desc: 'Scaffold React app with Vite' },
      { cmd: 'npm run dev -- --host', desc: 'Expose Vite dev server on LAN' },
      { cmd: 'npm run build', desc: 'Build optimized production assets' },
      { cmd: 'npm run preview', desc: 'Preview production build locally' },
      { cmd: 'npm install react-router-dom', desc: 'Add routing dependency' },
      { cmd: 'npm install @tanstack/react-query axios', desc: 'Add data fetching tools' },
      { cmd: 'npm install -D tailwindcss postcss autoprefixer', desc: 'Install Tailwind toolchain' },
      { cmd: 'npx tailwindcss init -p', desc: 'Generate Tailwind/PostCSS config' },
      { cmd: 'npm install framer-motion lucide-react react-hot-toast', desc: 'Install UI enhancement libs' }
    ]
  }
];
