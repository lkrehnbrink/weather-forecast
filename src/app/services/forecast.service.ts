import { HttpClient } from '@angular/common/http';
import { Injectable, WritableSignal, signal } from '@angular/core';
import { Observable, map, switchMap, tap } from 'rxjs';
import { GridForecast, Forecast } from '../interfaces/forecast';

@Injectable({
  providedIn: 'root',
})
export class ForecastService {
  readonly location: WritableSignal<GridForecast['properties']['relativeLocation']['properties'] | null> = signal(null);

  constructor(private _http: HttpClient) {}

  public getLocation(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      // TODO: We need access to the user's location in order to show the weather.
      // We can get this information from the browser's geolocation API.
      //
      // Desired changes - use the geolocation API to get the user's location and
      // return a promise that resolves with the position object.
      // If the user denies access to their location, the promise should reject with an error.

      if (!navigator.geolocation) {
        return reject(new Error('Geolocation is not supported by this browser.'));
      }
      return navigator.geolocation.getCurrentPosition(
        (pos) => resolve(pos),
        (err) => {
          console.error(err);
          return reject(err);
        }
      );
    });
  }

  // TODO: The two functions below look pretty similar... is there anyway we could
  // write a better a more concise method that handles both cases instead
  // duplicating the functionality?
  //
  // Desired change - add a third parameter `type` and use it to decide which
  // endpoint to call.
  //

  /**
   * Given a latitude and longitude, return the daily forecast
   */
  public getDailyForecast(lat: number, lng: number): Observable<Forecast> {
    return this.getGridForecast(lat, lng).pipe(
      switchMap(({ properties }) =>
        this._http.get<{ properties: Forecast }>(properties.forecast)
      ),
      map(({ properties }) => properties)
    );
  }

  /**
   * Given a latitude and longitude, return the hourly forecast
   */
  public getHourlyForecast(lat: number, lng: number): Observable<Forecast> {
    return this.getGridForecast(lat, lng).pipe(
      switchMap(({ properties }) =>
        this._http.get<{ properties: Forecast }>(properties.forecastHourly)
      ),
      map(({ properties }) => properties)
    );
  }

  private getGridForecast(lat: number, lng: number): Observable<GridForecast> {
    return this._http
      .get<GridForecast>(`https://api.weather.gov/points/${lat},${lng}`)
      .pipe(
        // TODO: Let's keep track of the city and state that we're get the forecast for...
        // Passively set our location when the observable emits a value here
        //
        // Desired changes - add `tap` operator and set `location` class member to
        // `properties.relativeLocation.properties` value from emitted response
        tap((gridForecast) =>
          this.location.set(gridForecast.properties.relativeLocation.properties)
        )
      );
  }
}
