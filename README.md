# AEM Dashboard

Angular 14 dashboard built for the AEM Enersol interview test. It has two modules: Sign In and Dashboard.

## Tech stack
- Angular 14 and Angular CLI 14
- Bootstrap 5 and SCSS
- ng2-charts and Chart.js
- npm, Git

## Prerequisites
- Node.js 16 or newer
- npm

## Setup
```bash
npm install --legacy-peer-deps
npm start
```
Then open http://localhost:4200

## Test credentials
- Username: `user@aemenersol.com`
- Password: `Test@123`

## Features
- **Sign In**
  - Reactive form with validation (the button stays disabled until the form is valid)
  - Loading state on the button while the API responds
  - Error message for wrong credentials
- **Dashboard**
  - Donut chart, bar chart and user table loaded from the API
  - Loading and error states
  - Sign Out button
- **Security**
  - Route guard: `/dashboard` redirects to Sign In when not authenticated
  - HTTP interceptor adds `Authorization: Bearer <token>` to every API call
  - An expired or invalid token (401) logs the user out and redirects to Sign In

## How authentication works
1. The Sign In form posts the credentials to the login API.
2. The API returns a Bearer token (a JWT string), which is stored in `localStorage`.
3. The interceptor attaches the token to every later request.
4. Sign Out removes the token and returns to Sign In.

## Project structure
```
src/app/core/models/            Dashboard response interfaces
src/app/core/services/          Auth and dashboard services
src/app/core/guards/            Route guard
src/app/core/interceptors/      Token interceptor
src/app/pages/login/            Sign In page
src/app/pages/dashboard/        Dashboard page
```

## API