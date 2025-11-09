# Online Learning Platform - Client

A modern React-based frontend for the SkillSphere online learning platform, built with React Router, Firebase Authentication, and TanStack Query.

## Features

- 🔐 Firebase Authentication (Email/Password & Google Sign-in)
- 📚 Course Management (View, Add, Update, Delete)
- 🎓 Enrollment System
- 🎨 Modern UI with Tailwind CSS & DaisyUI
- ⚡ Fast data fetching with TanStack Query
- 🎭 Smooth animations with Framer Motion & AOS
- 📱 Fully Responsive Design

## Tech Stack

- **React 18** - UI Library
- **React Router 7** - Client-side routing
- **Firebase** - Authentication
- **TanStack Query** - Data fetching and caching
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **AOS** - Scroll animations
- **React Hot Toast** - Notifications

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase project with Authentication enabled
- Backend API server running (see `backend-example/` folder)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd online-learning-platform-client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
# Firebase Configuration
VITE_apiKey=your_firebase_api_key
VITE_authDomain=your_firebase_auth_domain
VITE_projectId=your_firebase_project_id
VITE_storageBucket=your_firebase_storage_bucket
VITE_messagingSenderId=your_firebase_messaging_sender_id
VITE_appId=your_firebase_app_id

# Backend API URL (include /api in the URL)
VITE_API_URL=http://localhost:3000/api

# Image Upload Service (Optional - for course images)
VITE_IMGBB_API_KEY=your_imgbb_api_key
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── Pages/           # Page components
│   ├── Home.jsx
│   ├── AllCourses.jsx
│   ├── CourseDetails.jsx
│   ├── AddCourse.jsx
│   ├── UpdateCourse.jsx
│   ├── MyCourses.jsx
│   ├── MyEnrolled.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── NotFound.jsx
├── Layouts/         # Layout components
│   ├── MainLayout.jsx
│   └── DashboardLayout.jsx
├── Providers/       # Context providers
│   └── AuthProvider.jsx
├── Routes/          # Route components
│   └── PrivateRoute.jsx
├── firebase/        # Firebase configuration
│   └── firebase.config.js
└── main.jsx         # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_apiKey` | Firebase API Key | Yes |
| `VITE_authDomain` | Firebase Auth Domain | Yes |
| `VITE_projectId` | Firebase Project ID | Yes |
| `VITE_storageBucket` | Firebase Storage Bucket | Yes |
| `VITE_messagingSenderId` | Firebase Messaging Sender ID | Yes |
| `VITE_appId` | Firebase App ID | Yes |
| `VITE_API_URL` | Backend API Base URL (include `/api`) | Yes |
| `VITE_IMGBB_API_KEY` | ImgBB API Key for image uploads | No |

## Backend Setup

The backend server is located in the `backend-example/` folder. See `backend-example/README.md` for setup instructions.

**Important:** Make sure your backend is running and the `VITE_API_URL` in your `.env` file points to the correct backend URL.

## API Endpoints

The frontend expects the following API endpoints (all prefixed with `/api`):

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `POST /api/enrollments` - Enroll in course
- `GET /api/enrollments?studentEmail=...` - Get user enrollments

See `BACKEND_API_DOCUMENTATION.md` for complete API documentation.

## Features Overview

### Authentication
- Email/Password registration and login
- Google Sign-in
- Protected routes
- User session management

### Course Management
- Browse all courses
- View course details
- Filter by category
- Featured courses section

### Instructor Features
- Add new courses
- Update existing courses
- Delete courses
- View own courses

### Student Features
- Enroll in courses
- View enrolled courses
- Continue learning

## Deployment

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Add environment variables in Vercel dashboard
4. Deploy

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Add environment variables in Netlify dashboard

## Troubleshooting

### API Connection Issues
- Ensure backend server is running
- Check `VITE_API_URL` in `.env` file
- Verify CORS is configured on backend

### Firebase Authentication Issues
- Verify Firebase configuration in `.env`
- Check Firebase Authentication is enabled in Firebase Console
- Ensure Google Sign-in provider is enabled (if using)

### Image Upload Issues
- Verify `VITE_IMGBB_API_KEY` is set (optional)
- Check image file size (max 5MB)

## License

MIT
