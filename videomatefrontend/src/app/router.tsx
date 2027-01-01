import { createBrowserRouter } from "react-router";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";
import AppLayout from "@/components/layout/AppLayout";
import RegisterUser from "@/pages/RegisterUser";
import WatchPage from "@/pages/WatchPage";
import UploadPage from "@/pages/UploadPage";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [{
      element: <AppLayout />,
       children: [
        { path: "/", element: <HomePage /> },
        {path:"/watch/:videoId" ,  element: <WatchPage />},
        { path: "/upload", element: <UploadPage /> },

       ]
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