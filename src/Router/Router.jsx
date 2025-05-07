import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../Pages/Home";
import Bills from "../Pages/Bills";
import Profile from "../Pages/Profile";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../RootLayout/AuthLayout";
import UpdateProfile from "../Pages/UpdateProfile";
import BillDetails from "../Pages/BillDetails";
import PrivateRoute from "../Components/PrivateRoute/PrivateRoute ";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/bills",
        element: <PrivateRoute><Bills/></PrivateRoute>,
        loader: () => fetch("/data.json"),
      },
      {
        path: "/bills/:id",
        Component: BillDetails,
        loader: () => fetch("/data.json").then(res => res.json()),
      },
      {
        path: "/profile",
        element: <PrivateRoute><Profile/></PrivateRoute>
      },
      {
        path: "/profile/update",
        Component: UpdateProfile,
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/register",
        Component: Register,
      },
    ],
  },
]);
