import express from 'express';
import { initDb } from './infrastructure/persistence/db';

const app = express();
const PORT = 3000;

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

async function startServer() {
  await initDb();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();