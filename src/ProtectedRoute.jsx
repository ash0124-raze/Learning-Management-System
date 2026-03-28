import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const user = JSON.parse(sessionStorage.getItem("currentUser"));

  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;