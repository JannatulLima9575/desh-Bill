import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../Pages/Home";
  
  
export const router = createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      children: [
        {
            path:"/",
            Component: Home,
        }
      ]
    },
  ]);