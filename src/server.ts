import { createApp } from './infrastructure/web/app';
import { initDb } from './infrastructure/persistence/db';

const PORT = 3001;

async function startServer() {
    await initDb();

    const app = createApp();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

startServer();