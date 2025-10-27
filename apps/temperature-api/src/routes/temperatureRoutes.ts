import { Router } from 'express';
import { temperatureController } from '../controllers/temperatureController';

const router = Router();


router.get('/health', temperatureController.healthCheck.bind(temperatureController));

router.get('/temperature', temperatureController.getTemperature.bind(temperatureController));

router.get('/temperature/:sensorID', temperatureController.getTemperatureBySensorID.bind(temperatureController));

export default router;

