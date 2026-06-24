import {createBrowserRouter, Navigate} from 'react-router';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import Home from './pages/Home';
import Protected from './features/auth/components/Protected';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/login" replace />
    },
    {
        path: "/login", 
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/home",
        element:<Protected>
            <Home />
        </Protected>
    }
])