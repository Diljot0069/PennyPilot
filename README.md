# PennyPilot -- Personal Finance Tracker

PennyPilot is a full-stack personal finance tracker designed to help
users record income and expenses, organize spending, manage budgets, and
understand their financial activity through reports and visual
summaries.

## Features

-   **Transaction management:** Record and review income and expenses.
-   **Budget tracking:** Set budgets and monitor spending against them.
-   **Financial summaries:** View an overview of financial activity.
-   **Reports and charts:** Understand spending patterns through visual
    representations.
-   **Authentication:** User authentication supported by password
    hashing and JSON Web Tokens.
-   **Responsive frontend architecture:** React-based client-side
    application with routing and centralized state management.

> The exact screens and enabled features depend on the current
> implementation in the repository. Update this section if you add or
> remove functionality.

## Tech Stack

  Layer                        Technologies
  ---------------------------- --------------------------------
  Frontend                     React 19, Vite
  Routing                      React Router
  State management             Redux Toolkit, React Redux
  Charts                       Recharts
  Backend                      Node.js, Express 5
  Database                     MongoDB, Mongoose
  Authentication               JSON Web Token (JWT), bcryptjs
  Middleware / configuration   CORS, dotenv

## Project Structure

``` text
PennyPilot/
├── client/                 # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── server/                 # Express backend
│   ├── server.js
│   └── package.json
├── package.json            # Root-level development scripts
└── README.md
```

The folders shown above describe the main application structure. Your
repository may contain additional files and subfolders.

## Getting Started

### Prerequisites

Install the following before running the project:

-   Node.js (LTS recommended)
-   npm
-   MongoDB running locally, or a MongoDB connection string

### 1. Clone the repository

``` bash
git clone https://github.com/Diljot0069/PennyPilot.git
cd PennyPilot
```

### 2. Install dependencies

Install the root dependencies (if any):

``` bash
npm install
```

Install frontend dependencies:

``` bash
cd client
npm install
cd ..
```

Install backend dependencies:

``` bash
cd server
npm install
cd ..
```

### 3. Configure environment variables

Create a `.env` file in the `server/` directory. Add the variables
expected by your server configuration. A typical setup may look like:

``` env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/pennypilot
JWT_SECRET=replace_with_a_long_random_secret
```

If the application uses different environment variable names, use the
names referenced in `server/server.js` and the related configuration
files. Never commit real secrets or production database credentials.

### 4. Run the application

Open two terminals from the project root.

**Terminal 1 -- Start the backend:**

``` bash
npm run server:dev
```

**Terminal 2 -- Start the frontend:**

``` bash
npm run client
```

Vite will print the local frontend URL in the terminal. Open that URL in
your browser. The backend runs on the port configured in your
environment file.

### Available root scripts

  Command                  Purpose
  ------------------------ ---------------------------------------------
  `npm run client`         Starts the Vite frontend development server
  `npm run client:build`   Creates a production frontend build
  `npm run server`         Starts the Express backend
  `npm run server:dev`     Starts the backend with Node's watch mode

You can also run the scripts from each application folder:

``` bash
# From client/
npm run dev
npm run build

# From server/
npm run dev
npm start
```

## Application Architecture

PennyPilot follows a client--server architecture:

1.  The user interacts with the React frontend.
2.  The frontend sends HTTP requests to the Express API.
3.  Express handles routing, request processing, and authentication
    middleware.
4.  Mongoose communicates with MongoDB to read or update application
    data.
5.  The server returns a JSON response to the frontend.
6.  React updates the interface and visual summaries using the returned
    data.

``` text
User
  |
  v
React Frontend
  |
  | HTTP / API requests
  v
Express Backend
  |
  | Mongoose
  v
MongoDB
  |
  v
JSON Response
  |
  v
React UI / Reports
```

## Security Notes

-   Passwords should be stored as hashes, never as plain text.
-   Keep the JWT secret and database credentials in environment
    variables.
-   Validate and authorize protected API requests on the server.
-   Do not expose private environment files in Git.

## Future Enhancements

Possible improvements include:

-   Recurring transaction support
-   Monthly and category-wise budget alerts
-   Exporting reports to CSV or PDF
-   More detailed financial analytics
-   Improved filtering, search, and pagination
-   Deployment with production environment configuration
