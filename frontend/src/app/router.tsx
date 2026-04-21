import { createBrowserRouter, Navigate } from 'react-router-dom'
import AddStudent from '../components/students/AddStudent'
import AuthLayout from '../layouts/AuthLayout'
import MainLayout from '../layouts/MainLayout'
import LoginPage from '../pages/LogInPage'
import NotFound from '../pages/NotFound'
import Students from '../pages/Students'
import Teacher from '../pages/Teacher'
import AddTeacher from '../components/teachers/AddTeacher'

export const router = createBrowserRouter([
	{
    path: '/',
    element: <Navigate to="/login" />,
  },
  {
    path: '/login',
    element: <AuthLayout />,
    children: [{ index: true, element: <LoginPage /> }],
  },
	{
		element: <MainLayout />,
		children: [  
			{ path: '/students', element: <Students /> },
			{ path: '/teachers', element: <Teacher /> },
			{ path: '/add-student', element: <AddStudent /> },
			{ path: '/add-teacher', element: <AddTeacher /> },
		],
	},
	{ path: '*', element: <NotFound /> },
])
