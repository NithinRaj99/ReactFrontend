import { Navigate } from "react-router-dom";
import { isTokenExpired } from "../utils/auth"; // adjust path

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("coursetoken");

  if (!token || isTokenExpired(token)) {
    localStorage.removeItem("coursetoken");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;