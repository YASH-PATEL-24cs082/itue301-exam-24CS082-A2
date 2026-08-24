# Product Requirements Document (PRD)
## FitZone Gym & Class Booking System (ITUE301 Set B)

---

## 1. Project Overview & Objectives
**FitZone Gym & Class Booking System** is a full-stack web application designed to replace manual class bookings (e.g., via WhatsApp) with a structured digital platform. 

### Key Stakeholders & Roles
- **Member**: Can log in, view available trainer-led classes, filter trainers by specialization, submit class bookings, and view their personal booking history.
- **Trainer**: Featured on the platform with details regarding specialization and availability status.
- **Admin**: Has access to an admin management panel (lazy-loaded for performance).

---

## 2. Tech Stack & Dependencies

### 2.1 Backend Stack & Dependencies
- **Runtime Environment**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Environment Management**: `dotenv`
- **Security & Utilities**: `cors`, `jsonwebtoken` (or custom token validator)

#### Required npm Packages (Backend)
```bash
npm install express mongoose dotenv cors jsonwebtoken
npm install --save-dev nodemon
```

### 2.2 Frontend Stack & Dependencies
- **Library**: React.js (built with Vite)
- **Routing**: `react-router-dom` (v6+)
- **HTTP Client**: `axios` (or native `fetch`)
- **State Management**: React Context API (`AuthContext`) + `useState` / `useEffect`

#### Required npm Packages (Frontend)
```bash
npm install react-router-dom axios
```

---

## 3. Directory & Folder Structure

The repository must follow a clean monorepo / two-folder structure:

```
itue301-exam-[roll-number]-[batch]/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection logic using Mongoose
│   ├── controllers/
│   │   ├── authController.js     # Auth endpoint logic
│   │   ├── trainerController.js  # Trainer listing logic
│   │   └── bookingController.js  # Booking creation, fetching & status updates
│   ├── middleware/
│   │   ├── requestLogger.js      # Global logger capturing method, path, status, res time
│   │   ├── authGuard.js          # Bearer token validation middleware
│   │   └── errorHandler.js       # Global structured JSON error handler
│   ├── models/
│   │   ├── Member.js             # Mongoose schema for Member
│   │   ├── Trainer.js            # Mongoose schema for Trainer
│   │   └── ClassBooking.js       # Mongoose schema for ClassBooking
│   ├── routes/
│   │   ├── authRoutes.js         # Routes under /api/v1/auth
│   │   ├── trainerRoutes.js      # Routes under /api/v1/trainers
│   │   └── bookingRoutes.js      # Routes under /api/v1/bookings
│   ├── seed.js                   # Script to seed initial Trainer & Member data
│   ├── .env                      # Real environment variables (DO NOT COMMIT)
│   ├── .env.example              # Template environment variables (COMMIT THIS)
│   ├── server.js                 # Express entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation links using React Router
│   │   │   ├── ProtectedRoute.jsx# Auth wrapper for protected pages
│   │   │   └── TrainerCard.jsx   # Reusable card component displaying trainer info
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Auth context providing member, token, role, login, logout
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx     # Route: /
│   │   │   ├── ClassesPage.jsx   # Route: /classes (Protected)
│   │   │   ├── MyBookingsPage.jsx# Route: /my-bookings (Protected)
│   │   │   └── AdminPanel.jsx    # Route: /admin (Lazy-loaded)
│   │   ├── App.jsx               # Main App routing configuration with Suspense
│   │   ├── main.jsx              # React DOM render entry point
│   │   └── index.css             # Main styling & dynamic card status styles
│   ├── index.html
│   └── package.json
├── PRD.md                        # This specification document
└── README.md                     # Setup & execution documentation
```

---

## 4. Task-by-Task Functional Requirements

### Task 1: React Component Architecture (4 Marks)
- **Goal**: Set up reusable UI components and modular structure.
- **Pages**:
  - `LoginPage` (`/`)
  - `ClassesPage` (`/classes`)
  - `MyBookingsPage` (`/my-bookings`)
  - `AdminPanel` (`/admin`)
- **Components**:
  - `TrainerCard.jsx` located inside `src/components/`.
  - Accepts props: `name`, `specialization`, `available`.
  - Conditional availability display using an object map:
    ```javascript
    const statusMap = { true: 'Available', false: 'Fully Booked' };
    ```
  - CSS styling changes based on availability (e.g., green badge for Available, red badge for Fully Booked).

### Task 2: React Routing and State Management (4 Marks)
- **Goal**: Implement client-side routing, protected routes, and auth context.
- **Routing Configuration**:
  - `/` -> `LoginPage`
  - `/classes` -> `ClassesPage` (Protected)
  - `/my-bookings` -> `MyBookingsPage` (Protected)
  - `/admin` -> `AdminPanel` (Lazy-loaded via `React.lazy()` and wrapped in `<Suspense fallback={<Loading />}>`)
- **Navigation Bar**:
  - Uses `Link` / `NavLink` from `react-router-dom` to navigate without page reloads.
- **Booking Form (`ClassesPage`)**:
  - Controlled inputs for: `trainerId`, `className`, `date`, `timeSlot`.
  - Uses `useState` for form fields (at least 2 state variables used meaningfully).
  - Dynamic preview of selected values on the UI as state changes.
- **Authentication Context (`AuthContext`)**:
  - Holds state: `{ member, token, role }`.
  - Provides functions: `login(userData, token)`, `logout()`.
  - `ProtectedRoute` component checks auth state; redirects unauthenticated users to `/`.

### Task 3: Express REST API & Custom Middleware (4 Marks)
- **Goal**: Develop Express REST API with custom logging, auth middleware, and error handling.
- **Endpoints (`/api/v1/`)**:
  1. `POST /api/v1/auth/login`: Authenticate member, return user data + token.
  2. `GET /api/v1/trainers`: Fetch all trainers (Public).
  3. `POST /api/v1/bookings`: Create new class booking (Protected).
  4. `GET /api/v1/bookings/my`: Fetch logged-in member's bookings (Protected).
  5. `PATCH /api/v1/bookings/:id/status`: Update booking status (`booked` | `attended` | `cancelled`) (Protected).
- **Middlewares**:
  - **`requestLogger`**: Applied globally. Listens to `res.on('finish', ...)` and logs: `[METHOD] [PATH] [STATUS] [RESPONSE-TIME ms]`.
  - **`authGuard`**: Validates Bearer token from headers (`Authorization: Bearer <token>`). Attaches `req.member`. Applied to all protected routes.
  - **Global Error Handler**: Middleware with signature `(err, req, res, next)`. Formats errors into structured JSON response.

### Task 4: REST API Consumption in React (4 Marks)
- **Goal**: Connect React frontend to Express backend.
- **Fetching Trainers in `ClassesPage`**:
  - Executes `GET /api/v1/trainers` on mount via `useEffect()`.
  - State management for: `trainers` (array), `loading` (boolean), `error` (string/null).
  - Render states:
    1. Show loading indicator/message while fetching.
    2. Show error alert/message on fetch failure.
    3. Render list of `TrainerCard` components upon success.
- **Client-Side Search**:
  - Controlled search input field for filtering by `specialization`.
  - Performed purely client-side using `.filter()` without triggering additional backend API requests.

### Task 5: MongoDB + Mongoose Schema Design & Validation (4 Marks)
- **Goal**: Define MongoDB schemas with validation, population, and error handling.
- **Mongoose Schemas**:
  1. **Member**:
     - `name`: String, required.
     - `email`: String, required, unique.
     - `membershipType`: String, enum: `['basic', 'premium', 'platinum']`, default: `'basic'`.
  2. **Trainer**:
     - `name`: String, required.
     - `specialization`: String, required.
     - `available`: Boolean, default: `true`.
  3. **ClassBooking**:
     - `memberId`: `mongoose.Schema.Types.ObjectId`, ref: `'Member'`, required.
     - `trainerId`: `mongoose.Schema.Types.ObjectId`, ref: `'Trainer'`, required.
     - `className`: String, required.
     - `date`: Date/String, required.
     - `timeSlot`: String, required.
     - `status`: String, enum: `['booked', 'attended', 'cancelled']`, default: `'booked'`.
- **Populated Queries**:
  - `GET /api/v1/bookings/my` populates:
    - `memberId`: `'name email'`
    - `trainerId`: `'name specialization'`
- **Validation Error Handling**:
  - Explicitly catch `err.name === 'ValidationError'`.
  - Format Mongoose validation errors cleanly into JSON rather than exposing raw stack traces.

---

## 5. Database & Environment Configuration

### Backend `.env` Specification
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/fitzone_db
JWT_SECRET=fitzone_secret_key_2026
```

### Backend `.env.example` Specification
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

---

## 6. Execution & Verification Workflow

### 1. Database & Backend Startup
```bash
cd backend
npm install
npm run seed     # (Optional: seeds initial Member & Trainer data)
npm start        # Starts server on port 5000 using node server.js
```

### 2. Frontend Startup
```bash
cd frontend
npm install
npm run dev      # Starts Vite dev server (e.g. http://localhost:5173)
```

---

## 7. Final Submission Checklist
- [ ] Public GitHub repository named: `itue301-exam-[roll-number]-[batch]`
- [ ] Backend entry point starts with `node server.js` or `npm start`
- [ ] `.env.example` committed (real `.env` gitignored)
- [ ] `README.md` included with project name, setup, and run instructions
- [ ] PDF Report `[RollNo]_SetB_Report.pdf` containing required screenshots:
  1. `ClassesPage` rendering `TrainerCard` components with live API data.
  2. Postman/Thunder Client showing `201 Created` response on booking creation.
  3. MongoDB database view showing saved booking document with references.
