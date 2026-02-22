import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const user = {
    username: localStorage.getItem("username"),
    role: localStorage.getItem("role"),
  };

  if (user.username) {
    return user?.role === "admin" ? (
      <Navigate to="/admin/dashboard" replace />
    ) : (
      <Navigate to="/user/dashboard" replace />
    );
  }

  return children;
};

export default PublicRoute;
