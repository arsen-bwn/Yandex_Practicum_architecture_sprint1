export interface TemperatureData {
  value: number;
  unit: string;
  timestamp: string;
  location: string;
  status: string;
  sensor_id: string;
  sensor_type: string;
  description: string;
}

export interface LocationMapping {
  [key: string]: string;
}

export interface SensorMapping {
  [key: string]: string;
}

