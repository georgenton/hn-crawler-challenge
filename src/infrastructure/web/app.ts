import express from 'express';
import { createRoutes } from './routes';
import path from 'path';

export function createApp() {
  const app = express();

  app.use(express.static(path.join(__dirname, '../../../public')));

  app.use(express.json());

  app.use(createRoutes());

  return app;
}