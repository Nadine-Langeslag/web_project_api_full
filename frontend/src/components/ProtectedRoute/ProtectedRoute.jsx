import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute({ isAuthenticated, isLoading }) {
  if (isLoading) {
    return <p className="loading">Comprobando tu sesión…</p>;
  }

  if (isAuthenticated) {
    return <Outlet />;
  } else {
    return <Navigate to="/signin" replace />;
  }
}

export function PublicRoute({ isAuthenticated, isLoading }) {
  if (isLoading) {
    return <p className="loading">Comprobando tu sesión…</p>;
  }
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  } else {
    return <Outlet />;
  }
}
