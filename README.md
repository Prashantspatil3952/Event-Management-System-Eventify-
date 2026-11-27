# 🎉 Eventify – Event Management System

Eventify is a simple full-stack Event Management System built as a student project. It allows users to explore events, book tickets and manage their bookings, while administrators can manage events and monitor bookings from a dashboard.

## ✨ Features

### 👤 User
- Register and log in securely.
- Browse, search and filter upcoming events.
- View event details, pricing and ticket availability.
- Book 1–10 tickets per event.
- View booking history and booking codes.
- Cancel confirmed bookings.

### 🛠️ Admin
- Secure admin login with JWT authentication.
- View the admin dashboard and booking summary.
- Create, update and delete events.
- View all user bookings.
- Manage event capacity and ticket availability.

### 📱 Additional Features
- Responsive design for desktop, tablet and mobile.
- React Router navigation.
- Frontend and backend form validation.
- RESTful CRUD APIs.
- MongoDB database integration.
- Booking capacity checks to prevent overbooking.

## 🧰 Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| UI | CSS, Lucide React |

## ⚙️ Requirements

- Node.js 18 or newer (Node.js 20 LTS recommended).
- npm.
- MongoDB local installation or MongoDB Atlas.

## 🚀 Installation & Setup

**1. Extract the project** and open the `event-management-system` folder in VS Code.

**2. Configure `.env`** in the root project folder:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/event_management_system
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
ADMIN_NAME=System Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@12345
```

Update the database connection and admin credentials for your environment. Use a strong, private JWT secret.

**3. Install dependencies**

```bash
npm run install:all
```

**4. Start the application**

```bash
npm run dev
```

**5. Open in your browser**

- Frontend: http://localhost:5173
- Backend health check: http://localhost:5000/api/health

Press `Ctrl + C` in the terminal to stop the application.

## 🔐 Login Details

**Admin:** Use the email and password configured in the root `.env` file. The backend creates the admin account when it starts.

**User:** Register through the application's Register page.

## 🔗 Main API Routes

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | User |
| GET | `/api/events` | Public |
| GET | `/api/events/:id` | Public |
| GET | `/api/events/admin/all` | Admin |
| POST | `/api/events` | Admin |
| PUT | `/api/events/:id` | Admin |
| DELETE | `/api/events/:id` | Admin |
| POST | `/api/bookings/:eventId` | User |
| GET | `/api/bookings/my` | User |
| PATCH | `/api/bookings/:id/cancel` | Booking owner |
| GET | `/api/bookings/admin/all` | Admin |

Protected API requests use:

```text
Authorization: Bearer <JWT_TOKEN>
```

## 📁 Project Structure

```text
event-management-system/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── App.jsx
│       ├── api.js
│       ├── main.jsx
│       └── styles.css
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── utils/
│       └── index.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🎯 Project Outcome

This project demonstrates practical knowledge of:

- React frontend development and routing.
- Form validation and REST API integration.
- CRUD operations using Express.js.
- JWT-based authentication and role management.
- MongoDB database operations.
- Event booking and ticket capacity management.
- Responsive web application development.

## 📝 Note

Eventify is an educational project. It stores bookings in MongoDB and does not currently include real online payments, email/SMS notifications or ticket scanning.

**Built with React, Node.js and MongoDB.**