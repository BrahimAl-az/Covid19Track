import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Dashboard from "./pages/Dashboard";
import Predictions from "./pages/Predictions";
import RegionalData from "./pages/RegionalData";
import Statistics from "./pages/Statistics";
import Alerts from "./pages/Alerts";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: ProtectedRoute,
    children: [
      {
        path: "/",
        Component: Root,
        children: [
          { index: true, Component: Dashboard },
          { path: "predictions", Component: Predictions },
          { path: "regional", Component: RegionalData },
          { path: "statistics", Component: Statistics },
          { path: "alerts", Component: Alerts },
          { path: "profile", Component: Profile },
        ],
      },
    ],
  },
]);
