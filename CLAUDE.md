# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands
- Start the server: `npm start`
- Run all tests: `npm test`
- Run a specific test file: `npx jest <path_to_file>` (e.g., `npx jest tests/unit/customerService.test.js`)

## Architecture and Structure
The project is a Node.js/Express application following a layered architecture to separate concerns:

- `src/server.js`: Entry point that initializes the database and starts the Express server.
- `src/app.js`: Express application configuration, middleware setup, and route mounting.
- `src/routes/`: Defines API endpoints and maps them to controller methods.
- `src/controllers/`: Handles incoming HTTP requests, validates input, and calls the appropriate service methods.
- `src/services/`: Contains the business logic and orchestrates data flow between controllers and models.
- `src/models/`: Direct interaction with the PostgreSQL database using the `pg` library.
- `src/config/`: Database connection settings and initialization scripts (`dbInit.js`).
- `tests/`: 
  - `unit/`: Service layer tests mocking the database with Jest.
  - `integration/`: API endpoint tests using `supertest` and a test database.
- `docs/`: API documentation (Swagger HTML report) referencing `swagger.json`.

### Data Flow
Request $\rightarrow$ `routes` $\rightarrow$ `controllers` $\rightarrow$ `services` $\rightarrow$ `models` $\rightarrow$ Database
