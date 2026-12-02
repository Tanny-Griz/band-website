# Band Website

Full-stack website for an independent music band. The project includes a public React website, a protected admin area, a Spring Boot REST API, and a PostgreSQL database.

## Features

- Public band website with Home, Music, Shows, and Contact sections.
- Admin area available at `/admin`.
- Admin authentication with HTTP Basic Authentication.
- CRUD management for band profile, venues, tours, and shows.
- Responsive layout for desktop and mobile screens.

## Technology stack

### Frontend

- React
- TypeScript
- Vite
- CSS

### Backend

- Java 17+
- Spring Boot
- Spring Web MVC
- Spring Data JPA / Hibernate
- Spring Security
- Jakarta Validation
- Maven

### Database

- PostgreSQL

## Data model

The database contains four entities:


- A band can have many tours.
- A tour belongs to one band.
- A tour can have many shows.
- A show belongs to one tour and one venue.
- A venue can host many shows.

When creating data through the admin area, use this order:

1. Band
2. Venue
3. Tour
4. Show

## Requirements

Install the following tools before starting the project:

- Java 17 or newer;
- PostgreSQL;
- Node.js and npm;
- Git.

## Environment variables

The backend requires admin credentials and can optionally receive database and CORS settings from environment variables.

### Backend variables

```text
ADMIN_USERNAME=your-admin-username
ADMIN_PASSWORD_HASH=your-bcrypt-password-hash
DB_URL=jdbc:postgresql://localhost:5432/band_website
DB_USERNAME=your-postgres-username
DB_PASSWORD=your-postgres-password
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

`ADMIN_PASSWORD_HASH` must contain a BCrypt hash. Do not commit real passwords, password hashes, database credentials, or `.env` files to the repository.

For the deployed frontend, the backend CORS value must include its public origin, for example:

```text
CORS_ALLOWED_ORIGINS=https://band-website-eight.vercel.app
```

### Frontend variable

When the frontend and backend run on different hosts, set:

```text
VITE_API_URL=https://your-backend-host.example.com
```

The value should contain only the backend origin. Do not add `/api` at the end; the frontend adds `/api` to each request.

For local development, `VITE_API_URL` can be omitted because Vite proxies `/api` requests to `http://localhost:8080`.

## Running the backend locally

Open a terminal in the `backend` directory.

Set the required admin variables. For example:

```bash
export ADMIN_USERNAME=admin
export ADMIN_PASSWORD_HASH='your-bcrypt-password-hash'
```

Start Spring Boot:

```bash
./mvnw spring-boot:run
```

On Windows, use:

```bat
mvnw.cmd spring-boot:run
```

The backend runs on `http://localhost:8080`.

## Running the frontend locally

Open a second terminal in the `frontend` directory.

Install dependencies:

```bash
npm ci
```

Start the Vite development server:

```bash
npm run dev
```

Open the address shown by Vite, normally `http://localhost:5173`.

The admin area is available at `http://localhost:5173/admin`.

## Useful commands

### Backend

```bash
cd backend
./mvnw test
./mvnw clean package
```

### Frontend

```bash
cd frontend
npm run lint
npm run build
npm run preview
```

## REST API

Public read endpoints:

```text
GET /api/bands
GET /api/bands/{id}
GET /api/tours
GET /api/tours/{id}
GET /api/venues
GET /api/venues/{id}
GET /api/shows
GET /api/shows/{id}
```

Protected admin endpoints use HTTP Basic Authentication:

```text
GET    /api/auth/me

POST   /api/bands
PUT    /api/bands/{id}
DELETE /api/bands/{id}

POST   /api/tours?bandId={bandId}
PUT    /api/tours/{id}?bandId={bandId}
DELETE /api/tours/{id}

POST   /api/venues
PUT    /api/venues/{id}
DELETE /api/venues/{id}

POST   /api/shows?tourId={tourId}&venueId={venueId}
PUT    /api/shows/{id}?tourId={tourId}&venueId={venueId}
DELETE /api/shows/{id}
```

GET requests are public. Content-changing requests require admin credentials.

## Deployment

### Frontend

The frontend is configured for Vercel:

- Vercel Root Directory: `frontend`;
- build command: `npm run build`;
- output directory: `dist`;
- environment variable: `VITE_API_URL` with the public backend URL;
- `frontend/vercel.json` enables direct navigation to `/admin`.

### Backend

The backend can be deployed as a Docker service using `backend/Dockerfile`. Configure the database and admin environment variables on the hosting platform. Also set `CORS_ALLOWED_ORIGINS` to the exact frontend origin.

## Current deployment

- Frontend: https://band-website-eight.vercel.app/
- Admin area: https://band-website-eight.vercel.app/admin
- Backend API: https://band-website-w932.onrender.com

## Notes

- The project represents one band, not a directory of multiple bands.
- The public website currently uses static content for the hero and latest release sections.
- Ticket links are not stored in the current database model.
