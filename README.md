# FitZone Gym & Class Booking System (ITUE301 Set B)

A full-stack Web Application built using **React**, **Express.js**, **Node.js**, and **MongoDB with Mongoose** for managing gym trainer-led class reservations.

---

## 🚀 Features Implemented

1. **React Component Architecture**: Reusable `TrainerCard` component with dynamic status badges (`Available` / `Fully Booked`) using object mapping `{ true: 'Available', false: 'Fully Booked' }`.
2. **React Router & State Management**: Protected routes (`/classes`, `/my-bookings`, `/admin`) wrapped in `ProtectedRoute`, global `AuthContext` (`member`, `token`, `role`, `login`, `logout`), and lazy-loaded `/admin` panel using `React.lazy` + `Suspense`.
3. **Express REST API & Middleware**: Custom `requestLogger` logging `[METHOD] [PATH] [STATUS] [RESPONSE-TIME ms]`, `authGuard` Bearer token authentication, and global structured JSON `errorHandler`.
4. **API Consumption & Search**: Axios-powered `useEffect` data fetching in `ClassesPage` with loading, error, and data states, alongside client-side specialization filtering.
5. **MongoDB & Mongoose Schemas**: `Member`, `Trainer`, and `ClassBooking` schemas with schema-level validations, enum constraints, reference populations (`.populate()`), and validation error handling.

---

## 🛠️ Tech Stack & Dependencies

### Backend (`/backend`)
- **Express.js**: REST API framework
- **Mongoose / MongoDB**: Object Data Modeling & Database
- **dotenv**: Environment variables
- **cors**: Cross-Origin Resource Sharing
- **jsonwebtoken**: Authentication tokens

### Frontend (`/frontend`)
- **React.js**: User Interface
- **Vite**: Frontend build tool
- **react-router-dom**: Client-side navigation & route protection
- **axios**: HTTP request handling

---

## ⚙️ Setup & Running Instructions

### 1. Backend Setup
```bash
cd backend
npm install
```

#### Configure `.env` file
Ensure `backend/.env` exists (see `backend/.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/fitzone_db
JWT_SECRET=fitzone_secret_key_2026_exam
```

#### Seed Initial Database Records (Members & Trainers)
```bash
npm run seed
```

#### Start Backend Server
```bash
npm start
# OR
node server.js
```
*Server will listen on http://localhost:5000*

---

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Vite frontend will run on http://localhost:5173*

---

## 📡 REST API Endpoints Summary

| Method | Endpoint | Protection | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Public | Authenticates member and returns token |
| `GET` | `/api/v1/trainers` | Public | Retrieves all trainers |
| `POST` | `/api/v1/bookings` | Protected | Creates a new class booking |
| `GET` | `/api/v1/bookings/my` | Protected | Retrieves logged-in member's bookings |
| `PATCH` | `/api/v1/bookings/:id/status` | Protected | Updates booking status (`booked`, `attended`, `cancelled`) |

---

## 📌 Repository Information
- **Repository Name**: `itue301-exam-[roll-number]-[batch]`
- **Report Document**: `[RollNo]_SetB_Report.pdf`
