import {
    createBrowserRouter,
  } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../Pages/Home";
import Bills from "../Pages/Bills";
import Profile from "../Pages/Profile";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
  
  
export const router = createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      children: [
        {
            path:"/",
            Component: Home,
        },
        {
            path:"/bills",
            Component: Bills,
        },
        {
            path:"/profile",
            Component: Profile,
        },
        {
            path:"/login",
            Component: Login,
        },
        {
            path:"/register",
            Component: Register,
        },
      ]
    },
  ]);