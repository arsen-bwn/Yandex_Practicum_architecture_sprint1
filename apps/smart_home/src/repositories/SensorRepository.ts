import { Sensor, SensorCreateRequest, SensorUpdateRequest } from '../models';

export interface ISensorRepository {
  findById(id: number): Promise<Sensor | null>;
  findByLocation(location: string): Promise<Sensor | null>;
  findAll(): Promise<Sensor[]>;
  create(sensorData: SensorCreateRequest): Promise<Sensor>;
  update(id: number, sensorData: SensorUpdateRequest): Promise<Sensor | null>;
  delete(id: number): Promise<boolean>;
}

export class SensorRepository implements ISensorRepository {
  private sensors: Sensor[] = [];

  constructor() {
    this.initializeDefaultSensors();
  }

  private initializeDefaultSensors(): void {
    const now = new Date();
    
    this.sensors = [
      {
        id: 1,
        name: 'Living Room Temperature Sensor',
        type: 'temperature',
        location: 'Living Room',
        value: 0,
        unit: 'Celsius',
        status: 'active',
        lastUpdated: now,
        createdAt: now
      },
      {
        id: 2,
        name: 'Bedroom Temperature Sensor',
        type: 'temperature',
        location: 'Bedroom',
        value: 0,
        unit: 'Celsius',
        status: 'active',
        lastUpdated: now,
        createdAt: now
      },
      {
        id: 3,
        name: 'Kitchen Temperature Sensor',
        type: 'temperature',
        location: 'Kitchen',
        value: 0,
        unit: 'Celsius',
        status: 'active',
        lastUpdated: now,
        createdAt: now
      }
    ];
  }

  async findById(id: number): Promise<Sensor | null> {
    return this.sensors.find(sensor => sensor.id === id) || null;
  }

  async findByLocation(location: string): Promise<Sensor | null> {
    return this.sensors.find(sensor => 
      sensor.location.toLowerCase() === location.toLowerCase()
    ) || null;
  }

  async findAll(): Promise<Sensor[]> {
    return [...this.sensors];
  }

  async create(sensorData: SensorCreateRequest): Promise<Sensor> {
    const newId = Math.max(...this.sensors.map(s => s.id), 0) + 1;
    const now = new Date();
    
    const newSensor: Sensor = {
      id: newId,
      name: sensorData.name,
      type: sensorData.type,
      location: sensorData.location,
      value: 0,
      unit: sensorData.unit || 'Celsius',
      status: 'active',
      lastUpdated: now,
      createdAt: now
    };

    this.sensors.push(newSensor);
    return newSensor;
  }

  async update(id: number, sensorData: SensorUpdateRequest): Promise<Sensor | null> {
    const sensorIndex = this.sensors.findIndex(sensor => sensor.id === id);
    
    if (sensorIndex === -1) {
      return null;
    }

    const updatedSensor = {
      ...this.sensors[sensorIndex],
      ...sensorData,
      lastUpdated: new Date()
    };

    this.sensors[sensorIndex] = updatedSensor;
    return updatedSensor;
  }

  async delete(id: number): Promise<boolean> {
    const sensorIndex = this.sensors.findIndex(sensor => sensor.id === id);
    
    if (sensorIndex === -1) {
      return false;
    }

    this.sensors.splice(sensorIndex, 1);
    return true;
  }
}
