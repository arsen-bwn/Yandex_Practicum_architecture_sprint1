import { Sensor } from '../domain/domainModels';

export interface TemperatureResponse {
  temperature: number;
  location: string;
  sensorId: string;
  timestamp: string;
  unit: string;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  service: string;
}

export interface SensorResponse extends Sensor {}

export interface SensorsListResponse {
  sensors: Sensor[];
  total: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
  timestamp?: string;
}

export interface SuccessResponse {
  success: boolean;
  message: string;
  data?: any;
}
