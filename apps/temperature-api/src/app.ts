import express, { Express } from 'express';
import cors from 'cors';
import temperatureRoutes from './routes/temperatureRoutes';

export function createApp(): Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // Routes
  app.use('/', temperatureRoutes);

  return app;
}

