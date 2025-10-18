import { Sensor, SensorCreateRequest, SensorUpdateRequest, TemperatureResponse } from '../models';
import { ISensorRepository } from '../repositories/SensorRepository';

export interface ISensorService {
  getTemperature(location?: string, sensorId?: string): Promise<TemperatureResponse>;
  getSensorById(id: number): Promise<Sensor | null>;
  getSensorByLocation(location: string): Promise<Sensor | null>;
  getAllSensors(): Promise<Sensor[]>;
  createSensor(sensorData: SensorCreateRequest): Promise<Sensor>;
  updateSensor(id: number, sensorData: SensorUpdateRequest): Promise<Sensor | null>;
  deleteSensor(id: number): Promise<boolean>;
}

export class SensorService implements ISensorService {
  constructor(private sensorRepository: ISensorRepository) {}

  async getTemperature(location?: string, sensorId?: string): Promise<TemperatureResponse> {
    let finalLocation = location || '';
    let finalSensorId = sensorId || '';

    if (finalLocation === '') {
      switch (finalSensorId) {
        case '1':
          finalLocation = 'Living Room';
          break;
        case '2':
          finalLocation = 'Bedroom';
          break;
        case '3':
          finalLocation = 'Kitchen';
          break;
        default:
          finalLocation = 'Unknown';
      }
    }

    if (finalSensorId === '') {
      switch (finalLocation) {
        case 'Living Room':
          finalSensorId = '1';
          break;
        case 'Bedroom':
          finalSensorId = '2';
          break;
        case 'Kitchen':
          finalSensorId = '3';
          break;
        default:
          finalSensorId = '0';
      }
    }

    const temperature = Math.round((Math.random() * 7 + 18) * 10) / 10;

    
    const sensorIdNum = parseInt(finalSensorId);
    if (sensorIdNum > 0) {
      const sensor = await this.sensorRepository.findById(sensorIdNum);
      if (sensor) {
        await this.sensorRepository.update(sensorIdNum, { 
          value: temperature,
          status: 'active'
        });
      }
    }

    return {
      temperature,
      location: finalLocation,
      sensorId: finalSensorId,
      timestamp: new Date().toISOString(),
      unit: 'Celsius'
    };
  }

  async getSensorById(id: number): Promise<Sensor | null> {
    return await this.sensorRepository.findById(id);
  }

  async getSensorByLocation(location: string): Promise<Sensor | null> {
    return await this.sensorRepository.findByLocation(location);
  }

  async getAllSensors(): Promise<Sensor[]> {
    return await this.sensorRepository.findAll();
  }

  async createSensor(sensorData: SensorCreateRequest): Promise<Sensor> {
    if (!sensorData.name || !sensorData.type || !sensorData.location) {
      throw new Error('Name, type, and location are required');
    }

    return await this.sensorRepository.create(sensorData);
  }

  async updateSensor(id: number, sensorData: SensorUpdateRequest): Promise<Sensor | null> {
    const existingSensor = await this.sensorRepository.findById(id);
    if (!existingSensor) {
      return null;
    }

    return await this.sensorRepository.update(id, sensorData);
  }

  async deleteSensor(id: number): Promise<boolean> {
    return await this.sensorRepository.delete(id);
  }
}
