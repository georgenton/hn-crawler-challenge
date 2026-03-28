import express from 'express';
import path from 'path';
import { createRoutes } from './routes';

export function createApp() {
    const app = express();

    app.use(express.json());

    const publicPath = path.resolve(process.cwd(), 'public');

    app.use(express.static(publicPath));

    app.get('/', (_req, res) => {
        res.sendFile(path.join(publicPath, 'index.html'));
    });

    app.use(createRoutes());

    return app;
}