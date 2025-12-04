import { Component, computed, inject, input, signal } from '@angular/core';
import { Forecast } from '../../interfaces/forecast';
import { ForecastPeriodComponent } from "../forecast-period/forecast-period.component";
import { ForecastService } from '../../services/forecast.service';

@Component({
  selector: 'app-forecast',
  imports: [ForecastPeriodComponent],
  templateUrl: './forecast.component.html',
  styleUrl: './forecast.component.scss',
})
export class ForecastComponent {
  private forecastService = inject(ForecastService);

  forecast = input.required<Forecast>();

  type = input.required<'Daily' | 'Hourly'>();

  readonly currentCityAndState = computed(() => {
    const location = this.forecastService.location();
    if (!location) {
      return null;
    }
    return `${location.city}, ${location.state}`;
  });
}
