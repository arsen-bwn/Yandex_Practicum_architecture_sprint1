import express from 'express';
import cors from 'cors';
import { SensorRepository } from './repositories/SensorRepository';
import { SensorService } from './services/SensorService';
import { createSensorRoutes } from './routes/sensorRoutes';

export function createApp(): express.Application {
  const app = express();


  app.use(cors());
  app.use(express.json());

  const sensorRepository = new SensorRepository();
  const sensorService = new SensorService(sensorRepository);


  app.use('/', createSensorRoutes(sensorService));


  app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
      error: 'Internal server error',
      message: 'An unexpected error occurred'
    });
  });

 
  app.use('*', (req: express.Request, res: express.Response) => {
    res.status(404).json({
      error: 'Not found',
      message: `Route ${req.originalUrl} not found`
    });
  });

  return app;
}
