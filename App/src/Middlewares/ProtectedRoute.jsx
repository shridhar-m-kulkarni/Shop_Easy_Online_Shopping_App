
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        await axios.get(
          `${import.meta.env.VITE_USER_BASE_URL}/verify-token`,
          { withCredentials: true }
        );

        setIsAuthenticated(true);
      } catch (error) {
        setIsAuthenticated(false);
      }
    };

    verifyUser();
  }, []);

  if (isAuthenticated === null) {
    return <p>Checking authentication...</p>;
  }

  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/logIn" replace />;
};

export default ProtectedRoute;
