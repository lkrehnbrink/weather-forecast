import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForecastPeriodComponent } from './forecast-period.component';

describe('ForecastPeriodComponent', () => {
  let component: ForecastPeriodComponent;
  let fixture: ComponentFixture<ForecastPeriodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForecastPeriodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForecastPeriodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
