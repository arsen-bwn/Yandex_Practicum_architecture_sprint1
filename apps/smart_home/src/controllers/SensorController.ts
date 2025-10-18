import { Request, Response } from 'express';
import { SensorCreateRequest, SensorUpdateRequest, HealthResponse } from '../models';
import { ISensorService } from '../services/SensorService';

export class SensorController {
  constructor(private sensorService: ISensorService) {}

  async getTemperature(req: Request, res: Response): Promise<void> {
    try {
      const { location, sensorId } = req.query;
      
      const temperatureData = await this.sensorService.getTemperature(
        location as string,
        sensorId as string
      );

      res.json(temperatureData);
    } catch (error) {
      console.error('Error in getTemperature:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Failed to get temperature data'
      });
    }
  }

  async getSensorById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const sensorId = parseInt(id);

      if (isNaN(sensorId)) {
        res.status(400).json({ 
          error: 'Invalid sensor ID',
          message: 'Sensor ID must be a number'
        });
        return;
      }

      const sensor = await this.sensorService.getSensorById(sensorId);
      
      if (!sensor) {
        res.status(404).json({ 
          error: 'Sensor not found',
          message: `Sensor with ID ${sensorId} does not exist`
        });
        return;
      }

      res.json(sensor);
    } catch (error) {
      console.error('Error in getSensorById:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Failed to get sensor data'
      });
    }
  }

  async getAllSensors(req: Request, res: Response): Promise<void> {
    try {
      const sensors = await this.sensorService.getAllSensors();
      res.json(sensors);
    } catch (error) {
      console.error('Error in getAllSensors:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Failed to get sensors data'
      });
    }
  }

  async createSensor(req: Request, res: Response): Promise<void> {
    try {
      const sensorData: SensorCreateRequest = req.body;
      
      const newSensor = await this.sensorService.createSensor(sensorData);
      
      res.status(201).json(newSensor);
    } catch (error) {
      console.error('Error in createSensor:', error);
      
      if (error instanceof Error && error.message.includes('required')) {
        res.status(400).json({ 
          error: 'Validation error',
          message: error.message
        });
        return;
      }

      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Failed to create sensor'
      });
    }
  }

  async updateSensor(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const sensorId = parseInt(id);
      const updateData: SensorUpdateRequest = req.body;

      if (isNaN(sensorId)) {
        res.status(400).json({ 
          error: 'Invalid sensor ID',
          message: 'Sensor ID must be a number'
        });
        return;
      }

      const updatedSensor = await this.sensorService.updateSensor(sensorId, updateData);
      
      if (!updatedSensor) {
        res.status(404).json({ 
          error: 'Sensor not found',
          message: `Sensor with ID ${sensorId} does not exist`
        });
        return;
      }

      res.json(updatedSensor);
    } catch (error) {
      console.error('Error in updateSensor:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Failed to update sensor'
      });
    }
  }

  async deleteSensor(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const sensorId = parseInt(id);

      if (isNaN(sensorId)) {
        res.status(400).json({ 
          error: 'Invalid sensor ID',
          message: 'Sensor ID must be a number'
        });
        return;
      }

      const deleted = await this.sensorService.deleteSensor(sensorId);
      
      if (!deleted) {
        res.status(404).json({ 
          error: 'Sensor not found',
          message: `Sensor with ID ${sensorId} does not exist`
        });
        return;
      }

      res.status(204).send();
    } catch (error) {
      console.error('Error in deleteSensor:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Failed to delete sensor'
      });
    }
  }

  async getHealth(req: Request, res: Response): Promise<void> {
    const healthData: HealthResponse = {
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'temperature-api'
    };

    res.json(healthData);
  }
}
