# Weather Forecast App

This application contains the foundations to build a weather forecasting application using the free API from https://api.weather.gov. Follow the steps below, and by the time we're finished, we'll know the forecast for our current location.

1. SETUP OUR DEV ENVIRONMENT AND SERVE THE PROJECT (Angular familiarity)

First we need to setup our application. Perform the necessary steps to serve this angular project locally at http://localhost:4200, and then open it in your preferred browser (it should have an inspector so we can debug).

2. GET THE USER'S CURRENT LOCATION (Webdev familiarity - navigator API)

3. USE THE LOCATION TO GET THE GRID FORECAST (External API and service layer familiarity, DI understanding)

4. USE THE GRID FORECAST TO GET: (Ability to utilize types and interfaces to construct multi-layered requests, persist data)

  - Location details (city, state)
  - Daily forecast API URL
  - Hourly forecast API URL

5. DISPLAY THE CITY, STATE IN THE CLIENT (Component architecture and service interaction)

6. DISPLAY DAILY FORECAST PERIODS (Control flow)

  - Timeframe
  - Date
  - Temperature
  - Long Forecast Description
  - Icon

7. DISPLAY HOURLY FORECAST PERIODS (Iteration and progressive enhancement)

  - Timeframe
  - Date
  - Temperature
  - Short Forecast Description
  - Icon

8. TOGGLE BETWEEN FORECAST TYPES (Click handlers and conditional display)

9. Additional things to test

  - Angular cli, schematics
  - Styling/CSS
  - Signals vs RxJS
  - Store principals, NgRx
  - Change detection
  - Lazy loading components, modules, routes
  - Interceptors
  - Monorepos
