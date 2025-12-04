import { Component, input } from '@angular/core';
import { ForecastPeriod } from '../../interfaces/forecast';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-forecast-period',
  imports: [DatePipe],
  templateUrl: './forecast-period.component.html',
  styleUrl: './forecast-period.component.scss',
})
export class ForecastPeriodComponent {
  type = input.required<'Daily' | 'Hourly'>();

  period = input.required<ForecastPeriod>();
}
