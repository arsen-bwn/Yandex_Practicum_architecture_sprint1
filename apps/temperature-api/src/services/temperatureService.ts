import { TemperatureData, LocationMapping, SensorMapping } from '../types/temperature';
import { generateTemperatureData } from '../utils/temperature';

const LOCATION_TO_SENSOR: SensorMapping = {
  'Living Room': '1',
  'Bedroom': '2',
  'Kitchen': '3',
};

const SENSOR_TO_LOCATION: LocationMapping = {
  '1': 'Living Room',
  '2': 'Bedroom',
  '3': 'Kitchen',
};

export class TemperatureService {

  getTemperatureByLocation(location: string, sensorID?: string): TemperatureData {
    const finalSensorID = sensorID || this.getSensorIDFromLocation(location);
    return generateTemperatureData(location, finalSensorID);
  }

  
  getTemperatureBySensorID(sensorID: string, location?: string): TemperatureData {
    const finalLocation = location || this.getLocationFromSensorID(sensorID);
    return generateTemperatureData(finalLocation, sensorID);
  }

 
  getTemperature(location?: string, sensorID?: string): TemperatureData {
    let finalLocation = location || '';
    let finalSensorID = sensorID || '';

    if (!finalLocation && finalSensorID) {
      finalLocation = this.getLocationFromSensorID(finalSensorID);
    }

    if (!finalSensorID && finalLocation) {
      finalSensorID = this.getSensorIDFromLocation(finalLocation);
    }

    if (!finalLocation) {
      finalLocation = 'Unknown';
      finalSensorID = '0';
    }

    return generateTemperatureData(finalLocation, finalSensorID);
  }


  private getLocationFromSensorID(sensorID: string): string {
    return SENSOR_TO_LOCATION[sensorID] || 'Unknown';
  }

 
  private getSensorIDFromLocation(location: string): string {
    return LOCATION_TO_SENSOR[location] || '0';
  }
}

export const temperatureService = new TemperatureService();

