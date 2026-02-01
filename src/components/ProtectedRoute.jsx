import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
    const token = localStorage.getItem("token");
    console.log('*****************')

    // ❌ Not logged in
    if (!token) {
      return <Navigate to="/dashboard"  />;
    }

    // ✅ Logged in
    return <Outlet />;
};

export default ProtectedRoute;