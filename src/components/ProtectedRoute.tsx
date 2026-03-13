import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // Redirect to their own dashboard
    const dashMap: Record<UserRole, string> = {
      admin: "/admin",
      proponent: "/dashboard",
      scrutiny: "/scrutiny",
      mom: "/mom",
    };
    return <Navigate to={dashMap[user.role]} replace />;
  }

  return <Outlet />;
}
