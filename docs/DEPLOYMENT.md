# Deployment

Requires Node.js 22 or later.

```sh
npm test
npm run check
npm start
```

Open http://127.0.0.1:8787. The server binds to localhost by default and stores state in `data/brain-state.json`.

GitHub Pages can serve the static UI only; it cannot run `server.mjs` or persist the local JSON database. Do not expose this local server to the public internet as-is. A hosted API and durable database require separate setup and testing. Keep provider calls disabled until an explicitly approved free option is verified.
