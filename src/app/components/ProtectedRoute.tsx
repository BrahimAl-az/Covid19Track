import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute() {
    const isAuthenticated = !!localStorage.getItem("active_session");

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
