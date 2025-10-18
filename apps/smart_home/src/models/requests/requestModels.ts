import { SensorType } from '../domain/domainModels';

export interface SensorCreateRequest {
  name: string;
  type: SensorType;
  location: string;
  unit?: string;
}

export interface SensorUpdateRequest {
  name?: string;
  type?: SensorType;
  location?: string;
  value?: number;
  unit?: string;
  status?: string;
}

export interface TemperatureRequest {
  location?: string;
  sensorId?: string;
}
