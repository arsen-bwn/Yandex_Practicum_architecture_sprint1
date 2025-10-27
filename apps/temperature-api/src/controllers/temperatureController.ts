import { Request, Response } from 'express';
import { temperatureService } from '../services/temperatureService';

export class TemperatureController {

  getTemperature(req: Request, res: Response): void {
    const location = req.query.location as string;
    const sensorID = req.query.sensorId as string;

    const temperatureData = temperatureService.getTemperature(location, sensorID);
    res.json(temperatureData);
  }

  getTemperatureBySensorID(req: Request, res: Response): void {
    const sensorID = req.params.sensorID;
    const location = req.query.location as string | undefined;

    const temperatureData = temperatureService.getTemperatureBySensorID(sensorID, location);
    res.json(temperatureData);
  }

  healthCheck(req: Request, res: Response): void {
    res.json({ status: 'ok' });
  }
}

export const temperatureController = new TemperatureController();

