# Licoreria Management Backend

This is the backend part of the Licoreria Management project, which is built using Node.js, Express, and PostgreSQL with Prisma as the ORM.

## Project Structure

- **src/**: Contains the source code for the backend application.
  - **app.ts**: Entry point of the application where the Express app is initialized.
  - **controllers/**: Contains the controller files for handling business logic.
    - **licoreriaController.ts**: Manages CRUD operations for licorerias.
  - **routes/**: Contains route definitions for the application.
    - **licoreriaRoutes.ts**: Defines routes for licoreria-related operations.
  - **types/**: Contains TypeScript interfaces for type definitions.
    - **index.ts**: Defines interfaces for licoreria objects and request payloads.
  
- **prisma/**: Contains the Prisma schema and migration files.
  - **schema.prisma**: Defines the database schema for the application.
  - **migrations/**: Contains migration files for managing database schema changes.

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd licoreria-management/backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up the database**:
   Ensure you have PostgreSQL installed and running. Create a database for the application and update the connection string in the `.env` file.

4. **Run migrations**:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start the server**:
   ```bash
   npm run start
   ```

## API Endpoints

- **GET /licorerias**: Retrieve a list of all licorerias.
- **GET /licorerias/:id**: Retrieve a specific licoreria by ID.
- **POST /licorerias**: Create a new licoreria.
- **PUT /licorerias/:id**: Update an existing licoreria by ID.

## Technologies Used

- Node.js
- Express
- PostgreSQL
- Prisma
- TypeScript

## License

This project is licensed under the MIT License.