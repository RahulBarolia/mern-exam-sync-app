import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loading from "../components/Loading";

const PrivateRoute = ({ children }) => {
  const { data, error, isLoading } = useAuth();

  if (isLoading) {
    return <Loading />;
  }

  if (error || !data?.user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
