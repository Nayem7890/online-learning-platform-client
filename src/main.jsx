import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import { createBrowserRouter, RouterProvider } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'react-hot-toast';

// Providers
import AuthProvider from './Providers/AuthProvider.jsx';

// Layouts
import DashboardLayout from './Layouts/DashboardLayout.jsx';
import MainLayout from './Layouts/MainLayout.jsx';

// Routes
import PrivateRoute from './Routes/PrivateRoute.jsx';

// Pages
import Home from './Pages/Home.jsx';
import AllCourses from './Pages/AllCourses.jsx';
import CourseDetails from './Pages/CourseDetails.jsx';
import AddCourse from './Pages/AddCourse.jsx';
import UpdateCourse from './Pages/UpdateCourse.jsx';
import MyCourses from './Pages/MyCourses.jsx';
import MyEnrolled from './Pages/MyEnrolled.jsx';
import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import NotFound from './Pages/NotFound.jsx';

// Configure React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

// Router Configuration
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'courses',
        element: <AllCourses />,
      },
      {
        path: 'courses/:id',
        element: (
          <PrivateRoute>
            <CourseDetails />
          </PrivateRoute>
        ),
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      },
    ],
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: 'add-course',
        element: <AddCourse />,
      },
      {
        path: 'my-courses',
        element: <MyCourses />,
      },
      {
        path: 'my-enrolled',
        element: <MyEnrolled />,
      },
      {
        path: 'update-course/:id',
        element: <UpdateCourse />,
      },
    ],
  },
]);

// Render Application
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 2000,
            style: {
              fontSize: '14px',
              padding: '12px 16px',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
        <ReactQueryDevtools initialIsOpen={false} />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
);