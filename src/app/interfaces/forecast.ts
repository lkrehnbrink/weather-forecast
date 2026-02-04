export interface GridForecast {
  '@context': any[];
  id: string;
  type: string;
  geometry: {
    type: string;
    coordinates: [number, number];
  };
  properties: {
    '@id': string;
    '@type': string;
    cwa: string;
    forecastOffice: string;
    gridId: string;
    gridX: number;
    gridY: number;
    forecast: string;
    forecastHourly: string;
    forecastGridData: string;
    observationStations: string;
    relativeLocation: {
      type: string;
      geometry: {
        type: string;
        coordinates: [number, number];
      };
      properties: {
        city: string;
        state: string;
        distance: {
          unitCode: string;
          value: number;
        };
        bearing: {
          unitCode: string;
          value: number;
        };
      };
    };
    forecastZone: string;
    county: string;
    fireWeatherZone: string;
    timeZone: string;
    radarStation: string;
  };
}

export interface ForecastPeriod {
  detailedForecast: string;
  dewpoint: {
    unitCode: string;
    value: number;
  };
  endTime: string;
  icon: number;
  isDaytime: boolean;
  name: string;
  number: number;
  probabilityOfPrecipitation: {
    unitCode: string;
    value: number;
  };
  relativeHumidity: {
    unitCode: string;
    value: number;
  };
  shortForecast: string;
  startTime: string;
  temperature: number;
  temperatureTrend: any;
  temperatureUnit: string;
  windDirection: string;
  windSpeed: string;
}

export interface Forecast {
  elevation: {
    unitCode: string;
    value: number;
  };
  forecastGenerator: string;
  generatedAt: string;
  periods: ForecastPeriod[];
  units: string;
  updateTime: string;
  validTimes: string;
}
