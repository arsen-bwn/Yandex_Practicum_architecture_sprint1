import { TemperatureData } from '../types/temperature';


function generateRandomTemperature(): number {
  const min = 18;
  const max = 26;
  return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}


function getTemperatureDescription(temperature: number): string {
  if (temperature < 20) {
    return 'Cool and comfortable';
  } else if (temperature >= 20 && temperature < 23) {
    return 'Pleasant temperature';
  } else {
    return 'Warm and cozy';
  }
}


function getStatus(temperature: number): string {
  if (temperature < 18) {
    return 'low';
  } else if (temperature > 25) {
    return 'high';
  }
  return 'normal';
}


export function generateTemperatureData(location: string, sensorID: string): TemperatureData {
  const value = generateRandomTemperature();
  const timestamp = new Date().toISOString();

  return {
    value,
    unit: '°C',
    timestamp,
    location,
    status: getStatus(value),
    sensor_id: sensorID,
    sensor_type: 'temperature',
    description: getTemperatureDescription(value),
  };
}

