import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import AuthProvider from './Providers/AuthProvider.jsx';
import DashboardLayout from './Layouts/DashboardLayout.jsx';
import MainLayout from './Layouts/MainLayout.jsx';
import PrivateRoute from './Routes/PrivateRoute.jsx';
import Home from './Pages/Home.jsx';
import AllCourses from './Pages/AllCourses.jsx';
import AddCourse from './Pages/AddCourse.jsx';
import CourseDetails from './Pages/CourseDetails.jsx';
import MyCourses from './Pages/MyCourses.jsx';
import MyEnrolled from './Pages/MyEnrolled.jsx';
import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import NotFound from './Pages/NotFound.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "courses", element: <AllCourses /> },
      { path: "courses/:id", element: <PrivateRoute><CourseDetails /></PrivateRoute> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ]
  },
  {
    path: "/dashboard",
    element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
    children: [
      { path: "add-course", element: <AddCourse /> },
      { path: "my-courses", element: <MyCourses /> },
      { path: "my-enrolled", element: <MyEnrolled /> },
    ]
  }
]);

const qc = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={qc}>
        <AuthProvider>
          <RouterProvider router={router} />
          
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2000,
              style: { fontSize: "14px" },
            }}
          />
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>
);