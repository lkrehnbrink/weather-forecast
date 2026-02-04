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

  // TODO: Build a workflow to get the user's location, fetch the forecast for their 
  // location using the forecast service, and display some details in the component's template.
}
