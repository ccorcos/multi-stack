Goal for this project:
- setup claude code to work well
- setup testing
Stretch goals:
- setup deployment and monitoring
- setup public package deployment

Notes.
- no need to import packages into each other. its all there globally.
- if you wanted to publish these packages externally, add tpyescript, add local package dependencies, and a build step.




## Multi-Stack Workspace

This is a monorepo using npm workspaces with three packages:

### Packages

- **utils** - Shared utilities including date formatting helpers
- **client** - React + Vite frontend application
- **server** - Express.js backend API

### Getting Started

Install dependencies:
```bash
npm install
```

### Development

Run the client (on port 3000):
```bash
npm run dev:client
```

Run the server (on port 3001):
```bash
npm run dev:server
```

Run tests:
```bash
npm test
```

### Building

Build all packages:
```bash
npm run build
```

Build individual packages:
```bash
npm run build -w utils
npm run build -w client
npm run build -w server
```

### Package Details

#### utils
Located in `packages/utils/`, this package contains shared utilities:
- `formatDate(isoDate: string)` - Formats dates using date-fns formatRelative

Import using the path alias:
```typescript
import { formatDate } from '@utils/dateHelpers'
```

Run tests:
```bash
npm run test -w utils
```

#### client
Located in `packages/client/`, this is a React application built with Vite that:
- Uses the utils package
- Communicates with the backend API
- Proxies `/api` requests to the server on port 3001

#### server
Located in `packages/server/`, this is an Express.js API that:
- Uses the utils package
- Provides a `/api/ping` endpoint
- Runs on port 3001

