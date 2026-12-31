import { createBrowserRouter } from "react-router";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";
import AppLayout from "@/components/layout/AppLayout";
import RegisterPage from "@/pages/RegisterUser";
import RegisterUser from "@/pages/RegisterUser";
export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [{
      element: <AppLayout />,
       children: [{ path: "/", element: <HomePage /> }]
    }] 
   , 
  },
  {
    element: <GuestRoute />,
    children: [
      {path:"/register", element: <RegisterUser />},
      { path: "/login", element: <LoginPage /> }],
  },
]);