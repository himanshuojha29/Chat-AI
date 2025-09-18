import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "../screens/main/Home";
import Login from "../screens/auth/Login";
import HomeLayout from "../layouts/HomeLayout";
import DynamicChat from "../screens/main/DynamicChat";
import AuthLayout from "../layouts/AuthLayout";
import Register from "../screens/auth/Register";

const AppRouter = () => {

  let router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "chat/:id",
          element: <DynamicChat />
        }
      ]
    },
    {
      path:"/auth",
      element:<AuthLayout/>,
       children: [
        {
          index: true,
          element: <Register />
        },
        {
          path: "login",
          element: <Login />
        }
      ]
    }
  ]);

  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter
