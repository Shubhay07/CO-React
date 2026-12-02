import React from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import AuthLayout from '../layout/AuthLayout';
import MainLayaout from '../layout/MainLayaout';
import LoginPage from '../pages/LoginPage .jsx';
import RegisterPage from '../pages/RegisterPage';
import HomePage from '../pages/Homepage';

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AuthLayout />,
      children: [
        {
          path: 'login',
          element: <LoginPage />,
        },
        {
          path: 'register',
          element: <RegisterPage />,
        },
      ],
    },
    {
      path: '/main',
      element: <MainLayaout />,
      children: [
        {
          path: 'home',
          element: <HomePage />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes
