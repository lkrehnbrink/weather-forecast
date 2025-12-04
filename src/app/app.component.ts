import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { firstValueFrom, zip } from 'rxjs';
import { ForecastService } from './services/forecast.service';
import { Forecast } from './interfaces/forecast';
import { LoadingIndicatorComponent } from './components/loading-indicator/loading-indicator.component';
import { ForecastComponent } from './components/forecast/forecast.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoadingIndicatorComponent, ForecastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private forecastService = inject(ForecastService);

  forecasts = ['Daily', 'Hourly'];

  activeForecast = signal<'Daily' | 'Hourly'>('Daily');

  errorMessage = signal<string | null>(null);

  loading = signal(false);

  readonly forecastDaily: WritableSignal<Forecast | undefined> = signal(undefined);

  readonly forecastHourly: WritableSignal<Forecast | undefined> = signal(undefined);

  readonly forecast = computed(() => {
    if (!this.forecastDaily() || !this.forecastHourly()) {
      return null;
    }
    return this.activeForecast() === 'Daily' ? this.forecastDaily() : this.forecastHourly();
  });

  // TODO: Asking the user to click a button is tedious. Let's go ahead and request
  // their location when the app loads.
  //
  // Desired changes - use constructor, ngOnInit, or another lifecycle hook to request
  // the user's location on component load
  // async ngAfterViewInit(): Promise<void> {
  //   await this.getForecast();
  // }

  /**
   * Requests the users location and gets the daily and hourly forecasts
   */
  async getForecast(): Promise<void> {
    this.loading.set(true);

    await this.forecastService
      .getLocation()
      .then(async location =>
        firstValueFrom(
          zip(
            this.forecastService.getDailyForecast(location.coords.latitude, location.coords.longitude),
            this.forecastService.getHourlyForecast(location.coords.latitude, location.coords.longitude)
          )
        )
      )
      .then(([daily, hourly]) => {
        this.forecastDaily.set(daily);
        this.forecastHourly.set(hourly);
        this.errorMessage.set(null);
      })
      .catch(error => this.errorMessage.set('Something went wrong, please try again'))
      .finally(() => this.loading.set(false));
  }
}
