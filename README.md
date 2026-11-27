# Event Management System (Eventify)

A simple full-stack Event Management System made as a student project. Users can browse events, create an account, book tickets and view their bookings. An administrator can create, update and delete events and view all bookings.

## Features

### User
- Register and log in.
- Browse upcoming events and search by event name, category or city.
- View event details, date, time, venue, price and available tickets.
- Book between 1 and 10 tickets for an event.
- View booking history and booking code in the user dashboard.
- Cancel a confirmed booking.

### Admin
- Secure admin login using JWT authentication and role-based access.
- View the event management dashboard and booking summary.
- Create, edit and delete events.
- View bookings made by users.
- Manage event capacity and ticket availability.

### Other
- React Router navigation.
- Frontend and backend form validation.
- MongoDB database using Mongoose.
- Responsive layout for desktop, tablet and mobile screens.
- Ticket capacity checks to prevent bookings beyond the event limit.

> This is an educational project. It records bookings in MongoDB but does not include real online payments, email/SMS notifications or a ticket-scanning system.

## Technologies Used

- **Frontend:** React, Vite, React Router, Axios, Lucide React
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT), bcryptjs
- **Styling:** CSS

## Requirements

Install these before starting:

- Node.js 18 or newer (Node.js 20 LTS is recommended).
- npm (included with Node.js).
- MongoDB installed and running locally, or a MongoDB Atlas database.

## Setup and Run

### 1. Extract the project

Extract the ZIP file and open the `event-management-system` folder in VS Code.

### 2. Configure the `.env` file

Open the `.env` file in the main project folder (the same folder as the root `package.json`). Update the values for your computer and database:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/event_management_system
JWT_SECRET=replace_this_with_a_long_random_secret_key
CLIENT_URL=http://localhost:5173
ADMIN_NAME=System Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@12345
```

- For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.
- Change `JWT_SECRET` to a private random value with at least 20 characters.
- Change `ADMIN_EMAIL` and `ADMIN_PASSWORD` to the admin login details you want to use. The admin password must have at least 8 characters.
- Keep `CLIENT_URL` as shown for the normal local setup.

Do not upload or share your real `.env` file. It contains private settings. The `.env` file is excluded from Git using `.gitignore`; `.env.example` is safe to include because it contains example values.

### 3. Install packages

Open a terminal in the main `event-management-system` folder and run:

```bash
npm run install:all
```

### 4. Start the application

```bash
npm run dev
```

Open the following addresses in your browser:

- **Frontend:** http://localhost:5173
- **Backend health check:** http://localhost:5000/api/health

To stop the servers, press `Ctrl + C` in the terminal.

## Login

- **Admin:** Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from the root `.env` file. The backend creates the admin account when it starts for the first time.
- **User:** Register a new account from the Register page.

Do not register a normal user account with the admin email.

## Main API Routes

| Method | API route | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Log in and receive a JWT |
| GET | `/api/auth/me` | Logged in | Get current user details |
| GET | `/api/events` | Public | List, search and filter events |
| GET | `/api/events/:id` | Public | View event details |
| GET | `/api/events/admin/all` | Admin | Get all events for the admin dashboard |
| POST | `/api/events` | Admin | Create an event |
| PUT | `/api/events/:id` | Admin | Update an event |
| DELETE | `/api/events/:id` | Admin | Delete an event and its booking records |
| POST | `/api/bookings/:eventId` | Logged in | Book tickets for an event |
| GET | `/api/bookings/my` | Logged in | View the current user's bookings |
| PATCH | `/api/bookings/:id/cancel` | Booking owner | Cancel a booking |
| GET | `/api/bookings/admin/all` | Admin | View all bookings |

Protected requests use this HTTP header:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Project Folder Structure

```text
event-management-system/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── client/
│   ├── package.json
│   ├── index.html
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── App.jsx
│       ├── api.js
│       ├── main.jsx
│       └── styles.css
└── server/
    ├── package.json
    └── src/
        ├── config/
        ├── controllers/
        ├── middleware/
        ├── models/
        ├── routes/
        ├── utils/
        └── index.js
