import { createBrowserRouter } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Editor from "./components/Editor";
import ReactEditor from "./components/Editor";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
    children: [
      {
        path: "/content/:fileName",
        element: <ReactEditor />,
      },
    ],
  },
  {
    path: "/about",
    element: <h1>About</h1>,
  },
]);

export default router;
