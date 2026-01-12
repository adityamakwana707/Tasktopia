# Tasktopia

**Organize. Prioritize. Achieve.**

A modern, full-stack task management web application designed specifically for students. Tasktopia helps you manage assignments, deadlines, and study tasks in one organized workspace with smart deadline tracking and priority management.

![Tasktopia Logo](/frontend/public/logo.png)

---

## 📋 Table of Contents

- [Purpose](#purpose)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Data Models](#data-models)
- [Frontend Components](#frontend-components)
- [User Flows](#user-flows)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)

---

## 🎯 Purpose

Tasktopia is a focused task-management web application that demonstrates end-to-end full-stack development skills. It showcases:

- **Full CRUD operations** with RESTful API design
- **State management** with React hooks
- **API integration** using Fetch API
- **JWT-based authentication** with secure password hashing
- **Responsive UI** with modern design principles
- **Database persistence** with MongoDB Atlas
- **User data isolation** ensuring privacy and security

Perfect for students who need a clean, efficient way to track assignments, deadlines, and study tasks across multiple subjects.

---

## 🛠 Tech Stack

### Frontend
- **React 18** (Vite) - Modern React framework with fast HMR
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Router v6** - Client-side routing and navigation
- **Fetch API** - Native browser API for HTTP requests

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB Atlas** - Cloud-hosted NoSQL database
- **Mongoose** - MongoDB object modeling for Node.js
- **JWT (jsonwebtoken)** - Secure authentication tokens
- **bcrypt** - Password hashing library
- **CORS** - Cross-origin resource sharing middleware

### Development & Deployment
- **Git & GitHub** - Version control and source code management
- **Vercel** (Recommended for Frontend) - Serverless deployment platform
- **Render / Heroku** (Recommended for Backend) - Cloud application hosting

---

## ✨ Features

### Core Features (Must-Haves) ✅

- ✅ **User Authentication**
  - Secure signup and login with JWT tokens
  - Password hashing with bcrypt
  - Protected routes and API endpoints
  - Persistent sessions with localStorage

- ✅ **Task Management (Full CRUD)**
  - Create tasks with title, description, subject, due date, priority, and estimated time
  - Edit tasks via modal interface
  - Delete tasks with confirmation
  - Mark tasks as complete/incomplete

- ✅ **Smart Deadline Handling**
  - Automatic overdue detection
  - Visual highlighting of overdue tasks (red border + background tint)
  - "Overdue by X days" indicator
  - Real-time date calculations

- ✅ **Filtering & Sorting**
  - Filter by status: All / Pending / Completed
  - Sort by: Due Date (ascending) / Priority (high → low)
  - Dynamic task count display

- ✅ **Responsive Design**
  - Mobile-first approach
  - Optimized for phones, tablets, and desktops
  - Touch-friendly interface elements
  - Adaptive layouts with Tailwind breakpoints

- ✅ **Modern UI/UX**
  - Modal-based task creation and editing
  - Clean, intuitive navigation with sticky navbar
  - Loading states and error handling
  - Empty states with helpful messages
  - Smooth transitions and hover effects

- ✅ **Data Persistence**
  - MongoDB Atlas cloud database
  - User-specific task isolation
  - Automatic timestamps (createdAt, updatedAt)

### Optional Features (Stretch) 🚀

- ✅ **JWT Authentication** - Fully implemented with user isolation
- 🔄 **Search Tasks** - Can be added with client-side filtering
- 🔄 **Drag-and-Drop Ordering** - Future enhancement
- 🔄 **Notifications** - Can be added for overdue tasks

---

## 📁 Project Structure

```
tasktopia/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with password hashing
│   │   └── Task.js           # Task schema with validation
│   ├── routes/
│   │   ├── auth.js           # Signup & login endpoints
│   │   └── tasks.js           # CRUD operations for tasks
│   ├── middleware/
│   │   └── auth.js           # JWT verification middleware
│   ├── server.js             # Express server setup
│   ├── package.json
│   └── .env                  # Environment variables (not in repo)
│
├── frontend/
│   ├── public/
│   │   └── logo.png          # Tasktopia logo
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Global navigation
│   │   │   ├── Landing.jsx          # Homepage with features
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── Register.jsx         # Signup page
│   │   │   ├── Dashboard.jsx        # Main task management view
│   │   │   ├── CreateTaskModal.jsx  # Modal for creating tasks
│   │   │   ├── EditModal.jsx        # Modal for editing tasks
│   │   │   ├── TaskList.jsx         # Task list with filters/sort
│   │   │   └── TaskItem.jsx         # Individual task card
│   │   ├── utils/
│   │   │   ├── api.js               # API request utilities
│   │   │   └── auth.js              # Authentication helpers
│   │   ├── App.jsx                  # Root component with routing
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Tailwind imports
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── README.md
└── prd.txt                      # Product Requirement Document
```

---

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB Atlas** account (free tier works)
- **Git** (for version control)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tasktopia
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

   > **Note:** Replace `username`, `password`, and `cluster` with your MongoDB Atlas credentials.

4. **Start the server:**
   ```bash
   # Production mode
   npm start

   # Development mode (with auto-reload)
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional):**
   ```env
   VITE_API_URL=http://localhost:5000
   ```

   > **Note:** If not set, defaults to `http://localhost:5000`

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### `POST /api/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors:**
- `400` - Missing fields or email already registered
- `500` - Server error

---

#### `POST /api/auth/login`
Authenticate existing user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Errors:**
- `400` - Missing email or password
- `401` - Invalid credentials
- `500` - Server error

---

### Task Endpoints (Protected - Requires JWT)

All task endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

#### `POST /api/tasks`
Create a new task.

**Request Body:**
```json
{
  "title": "Complete Math Assignment",
  "description": "Finish chapter 5 exercises",
  "subject": "Mathematics",
  "priority": "high",
  "dueDate": "2024-12-25T10:00:00",
  "estimatedTime": "2 hours"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "title": "Complete Math Assignment",
  "description": "Finish chapter 5 exercises",
  "subject": "Mathematics",
  "priority": "high",
  "dueDate": "2024-12-25T10:00:00.000Z",
  "estimatedTime": "2 hours",
  "completed": false,
  "createdAt": "2024-12-20T10:00:00.000Z",
  "updatedAt": "2024-12-20T10:00:00.000Z"
}
```

**Errors:**
- `400` - Missing title or dueDate
- `401` - No token provided or invalid token
- `500` - Server error

---

#### `GET /api/tasks`
Get all tasks for the authenticated user.

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "title": "Complete Math Assignment",
    "description": "Finish chapter 5 exercises",
    "subject": "Mathematics",
    "priority": "high",
    "dueDate": "2024-12-25T10:00:00.000Z",
    "estimatedTime": "2 hours",
    "completed": false,
    "createdAt": "2024-12-20T10:00:00.000Z",
    "updatedAt": "2024-12-20T10:00:00.000Z"
  }
]
```

**Errors:**
- `401` - No token provided or invalid token
- `500` - Server error

---

#### `PUT /api/tasks/:id`
Update an existing task.

**Request Body (all fields optional):**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "subject": "Updated Subject",
  "priority": "medium",
  "dueDate": "2024-12-26T10:00:00",
  "estimatedTime": "3 hours",
  "completed": true
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "title": "Updated Title",
  "completed": true,
  "updatedAt": "2024-12-20T11:00:00.000Z",
  ...
}
```

**Errors:**
- `401` - No token provided or invalid token
- `404` - Task not found or doesn't belong to user
- `500` - Server error

---

#### `DELETE /api/tasks/:id`
Delete a task.

**Response (200):**
```json
{
  "message": "Task deleted"
}
```

**Errors:**
- `401` - No token provided or invalid token
- `404` - Task not found or doesn't belong to user
- `500` - Server error

---

## 🗄 Data Models

### User Model

```javascript
{
  _id: ObjectId,              // Auto-generated MongoDB ID
  name: String,                // User's full name (required)
  email: String,               // Unique email address (required, lowercase)
  passwordHash: String,        // Bcrypt hashed password (required)
  createdAt: Date             // Account creation timestamp
}
```

### Task Model

```javascript
{
  _id: ObjectId,              // Auto-generated MongoDB ID
  userId: ObjectId,           // Reference to User (required)
  title: String,              // Task title (required)
  description: String,        // Task description (optional)
  subject: String,            // Subject/category (optional)
  estimatedTime: String,      // Estimated completion time (optional)
  priority: String,           // 'low' | 'medium' | 'high' (default: 'medium')
  dueDate: Date,             // Task due date (required)
  completed: Boolean,        // Completion status (default: false)
  createdAt: Date,           // Task creation timestamp
  updatedAt: Date            // Last update timestamp
}
```

**Relationships:**
- Each task belongs to exactly one user (`userId` foreign key)
- Users can have multiple tasks (one-to-many relationship)
- All task queries are automatically filtered by `userId` for security

---

## 🎨 Frontend Components

### Component Breakdown

| Component | Purpose | Key Features |
|-----------|---------|--------------|
| **App** | Root component | React Router setup, protected routes |
| **Navbar** | Global navigation | Logo, auth-aware links, logout |
| **Landing** | Homepage | Hero section, feature cards, CTAs |
| **Login** | Authentication | Email/password form, error handling |
| **Register** | User signup | Name/email/password, validation |
| **Dashboard** | Main app view | Task list, create button, modals |
| **CreateTaskModal** | Task creation | Form with validation, modal UI |
| **EditModal** | Task editing | Pre-filled form, update logic |
| **TaskList** | Task display | Filtering, sorting, empty states |
| **TaskItem** | Task card | Task details, actions, overdue highlighting |

### State Management

- **React Hooks** (`useState`, `useEffect`) for local state
- **React Router** for navigation and route protection
- **localStorage** for JWT token persistence
- **Fetch API** for all HTTP requests

---

## 🔄 User Flows

### 1. New User Registration Flow
```
Landing Page → Click "Get Started" → Register Form → 
Fill Details → Submit → JWT Token Stored → Redirect to Dashboard
```

### 2. Existing User Login Flow
```
Landing Page → Click "Login" → Login Form → 
Enter Credentials → Submit → JWT Token Stored → Redirect to Dashboard
```

### 3. Task Creation Flow
```
Dashboard → Click "New Task" Button → Modal Opens → 
Fill Task Form → Submit → API Call → Task Added → Modal Closes → List Updates
```

### 4. Task Completion Flow
```
Dashboard → Click Task Checkbox → API Call (PUT) → 
Task Marked Complete → UI Updates (strikethrough, grayed out)
```

### 5. Task Editing Flow
```
Dashboard → Click "Edit" on Task → Modal Opens with Pre-filled Data → 
Modify Fields → Click "Save Changes" → API Call (PUT) → 
Task Updated → Modal Closes → List Updates
```

### 6. Task Filtering/Sorting Flow
```
Dashboard → Select Filter (All/Pending/Completed) → 
Select Sort (Due Date/Priority) → List Updates Dynamically
```

---

## 🚢 Deployment

### Frontend Deployment (Vercel)

1. **Push code to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set root directory to `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Add environment variable: `VITE_API_URL=https://your-backend-url.com`

3. **Deploy:**
   - Click "Deploy"
   - Vercel will automatically build and deploy

### Backend Deployment (Render)

1. **Prepare for deployment:**
   - Ensure `package.json` has a `start` script
   - Add `"engines": { "node": ">=16.0.0" }` to `package.json`

2. **Connect to Render:**
   - Go to [render.com](https://render.com)
   - Create a new "Web Service"
   - Connect your GitHub repository
   - Set root directory to `backend`
   - Build command: `npm install`
   - Start command: `npm start`

3. **Configure Environment Variables:**
   - `PORT` - Render will provide this automatically
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A strong random string

4. **Deploy:**
   - Click "Create Web Service"
   - Render will build and deploy your backend

### MongoDB Atlas Setup

1. **Create Account:**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free tier

2. **Create Cluster:**
   - Choose free tier (M0)
   - Select your preferred region

3. **Configure Database Access:**
   - Create a database user
   - Set username and password (save these!)

4. **Configure Network Access:**
   - Add IP address: `0.0.0.0/0` (allow all for development)
   - For production, use specific IPs

5. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

---

## 📸 Screenshots

> **Note:** Add screenshots of your deployed application here:
> - Landing page
> - Dashboard with tasks
> - Task creation modal
> - Task editing modal
> - Mobile responsive views

---

## 🔮 Future Enhancements

- [ ] **Search Functionality** - Client-side search across task titles and descriptions
- [ ] **Drag-and-Drop Reordering** - Visual task prioritization
- [ ] **Email Notifications** - Alerts for overdue tasks
- [ ] **Task Categories/Tags** - Advanced organization
- [ ] **Calendar View** - Visual timeline of tasks
- [ ] **Task Templates** - Quick task creation from templates
- [ ] **Export/Import** - Backup tasks as JSON/CSV
- [ ] **Dark Mode** - Theme toggle for better UX
- [ ] **Task Statistics** - Completion rates, productivity insights
- [ ] **Collaboration** - Share tasks with classmates

---

## 📝 Summary

**Tasktopia** is a production-ready, full-stack task management application that demonstrates modern web development practices. It features secure JWT authentication, a clean React-based UI, and a robust Express.js backend with MongoDB persistence. The application is fully responsive, includes smart deadline tracking, and provides an intuitive user experience for students managing their academic workload.

**Key Achievements:**
- ✅ Complete authentication system with JWT
- ✅ Full CRUD operations with user data isolation
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Modal-based task management for better UX
- ✅ Smart deadline detection and visual indicators
- ✅ Production-ready code structure and error handling

---

## 📄 License

This project is open source and available for educational purposes.

---

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Built with [React](https://react.dev/) and [Express.js](https://expressjs.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database hosted on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Deployed on [Vercel](https://vercel.com) and [Render](https://render.com)

---

**Made with ❤️ for students who want to stay organized and achieve their goals.**
# Tasktopia
