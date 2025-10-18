export type SensorType = 'temperature' | 'humidity' | 'pressure';

export interface Sensor {
  id: number;
  name: string;
  type: SensorType;
  location: string;
  value: number;
  unit: string;
  status: string;
  lastUpdated: Date;
  createdAt: Date;
}

export interface House {
  id: string;
  name: string;
  rooms: Room[];
}

export interface Room {
  id: string;
  name: string;
  houseId: string;
  sensors: Sensor[];
}
