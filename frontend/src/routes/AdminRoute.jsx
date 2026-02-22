import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const AdminRoute = ({ children }) => {
  const { data, error, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !data?.user) {
    return <Navigate to="/login" replace />;
  }

  return data.user.role === "admin" ? (
    children
  ) : (
    <Navigate to="/user/dashboard" replace />
  );
};

export default AdminRoute;
