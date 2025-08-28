import { createBrowserRouter, RouterProvider } from "react-router-dom";
import UserList from "./pages/UserList";
import UserCreate from "./pages/user/UserCreate";

const router = createBrowserRouter([
  {
    path: "/",
    element: <UserList />,
  },
  {
    path: "/usercreate",
    element: <UserCreate />,
  },
]);
const Router = () => {
  return <RouterProvider router={router} />;
};

export default Router;
