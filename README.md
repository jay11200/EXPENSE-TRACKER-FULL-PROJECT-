# Expense Tracker (MERN)

A full-stack expense tracking application built with the MERN stack. Users can register, log in, add expenses, view totals, and analyze spending with dashboard analytics and filters.

## Tech Stack

- MongoDB
- Express.js
- React.js
- Node.js
- Tailwind CSS

## Features

- User registration and login
- Add, list, and delete expenses
- Dashboard with total and date-wise calculations
- Charts tab with analytics, filter view, and monthly average view
- Protected flow using stored user session data

## Project Structure

- `client/` - React frontend
- `server/` - Node/Express backend
- `README.md` - Project documentation

## Environment Setup

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=<your_mongodb_connection_string>
PORT=5000
```

Do not hardcode credentials in source code. Keep all secrets in `.env`.

## Run the Project

### 1) Start Backend

```bash
cd server
npm install
node server.js
```

### 2) Start Frontend

```bash
cd client
npm install
npm start
```

Frontend runs on `http://localhost:3000` and backend on `http://localhost:5000` (default).