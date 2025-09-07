# Licoreria Management Project

This project is a full-stack application for managing liquor stores (licorerias) using Next.js for the frontend and Node.js with Express for the backend. The application utilizes PostgreSQL as the database and Prisma as the ORM.

## Project Structure

```
LICORAI
├── backend
│   ├── src
│   │   ├── app.ts               # Entry point for the backend application
│   │   ├── controllers           # Contains controllers for handling requests
│   │   │   └── licoreriaController.ts
│   │   ├── routes                # Defines the API routes
│   │   │   └── licoreriaRoutes.ts
│   │   └── types                 # Type definitions for the application
│   │       └── index.ts
│   ├── prisma                    # Prisma setup for database management
│   │   ├── schema.prisma         # Defines the database schema
│   │   └── migrations            # Contains migration files
│   ├── package.json              # Backend dependencies and scripts
│   ├── tsconfig.json             # TypeScript configuration for the backend
│   └── README.md                 # Documentation for the backend
├── frontend
│   ├── src
│   │   ├── pages                 # Contains the main pages of the application
│   │   │   └── index.tsx
│   │   ├── components            # Reusable components for the frontend
│   │   │   └── LicoreriaList.tsx
│   │   └── styles                # Global styles for the application
│   │       └── globals.css
│   ├── package.json              # Frontend dependencies and scripts
│   ├── tsconfig.json             # TypeScript configuration for the frontend
│   └── README.md                 # Documentation for the frontend
└── README.md                     # Overall documentation for the project
```

## Features

- **CRUD Operations**: Manage licorerias with create, read, update, and delete functionalities.
- **Responsive Design**: The frontend is built with a responsive design to ensure usability across devices.
- **Database Integration**: Utilizes PostgreSQL for data storage and Prisma for database interactions.

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- npm or yarn

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd licoreria-management
   ```

2. Set up the backend:
   - Navigate to the backend directory:
     ```
     cd backend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Set up the database and run migrations:
     ```
     npx prisma migrate dev
     ```

3. Set up the frontend:
   - Navigate to the frontend directory:
     ```
     cd ../frontend
     ```
   - Install dependencies:
     ```
     npm install
     ```

### Running the Application

- Start the backend server:
  ```
  cd backend
  npm run start
  ```

- Start the frontend application:
  ```
  cd frontend
  npm run dev
  ```

Visit `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.