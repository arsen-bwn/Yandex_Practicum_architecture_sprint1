import { Router } from 'express';
import { SensorController } from '../controllers/SensorController';
import { ISensorService } from '../services/SensorService';

export function createSensorRoutes(sensorService: ISensorService): Router {
  const router = Router();
  const sensorController = new SensorController(sensorService);


  router.get('/temperature', (req, res) => sensorController.getTemperature(req, res));

  router.get('/health', (req, res) => sensorController.getHealth(req, res));
  
  router.get('/sensors', (req, res) => sensorController.getAllSensors(req, res));
  router.get('/sensors/:id', (req, res) => sensorController.getSensorById(req, res));
  router.post('/sensors', (req, res) => sensorController.createSensor(req, res));
  router.put('/sensors/:id', (req, res) => sensorController.updateSensor(req, res));
  router.delete('/sensors/:id', (req, res) => sensorController.deleteSensor(req, res));

  return router;
}
