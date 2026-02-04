import { Injectable, WritableSignal, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Forecast, GridForecast } from '../interfaces/forecast';

@Injectable({
  providedIn: 'root',
})
export class ForecastService {
  // TODO: #3 Persists the location information from the Gridforecast response anytime it's updated.
  readonly location: WritableSignal<GridForecast['properties']['relativeLocation']['properties'] | null> = signal(null);


  public getLocation(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      // TODO:#1 We need access to the user's location in order to show the weather.
      // We can get this information from the browser's geolocation API.
    });
  }

  /**
   * Gets the grid forecast for the given latitude and longitude.
   * @param lat 
   * @param lng 
   * @returns Observable<GridForecast>
   */
  public getGridForecast(lat: number, lng: number): Observable<GridForecast> | void {
    // TODO: #2 call the weather.gov API and get the grid forecast for the given latitude and longitude.
    // The api url shape is https://api.weather.gov/points/{LATITUDE},{LONGITUDE}
  }

  /**
   * Gets the forecast details from the given forecast URL.
   * @param url 
   * @returns Observable<Forecast>
   */
  public getForecast(url: string): Observable<Forecast> | void {
    // TODO: #4 Use the `forecast` property from a GridForecast to get the forecast details.
    // The `forecast` property is a URL that we can call to get the forecast details.
    // The forecast details response shape is defined in the Forecast interface.
  }
}
