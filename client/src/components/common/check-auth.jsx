import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  // 1. Not authenticated → only allow register/account
  if (
    !isAuthenticated &&
    !(location.pathname.includes("/account") || location.pathname.includes("register"))
  ) {
    return <Navigate to="/auth/login" replace />;
  }

  // 2. Authenticated → prevent accessing auth pages
  if (
    isAuthenticated &&
    (location.pathname.includes("/auth/login") || location.pathname.includes("/auth/register"))
  ) {
    if (user?.role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    } else {
      return <Navigate to="/shop/home" replace />;
    }
  }

  // 3. Non-admin trying to access admin routes
  if (isAuthenticated && user?.role !== "admin" && location.pathname.includes("/admin")) {
    return <Navigate to="/unauth-page" replace />;
  }

  // 4. Admin trying to access shopping routes
  if (isAuthenticated && user?.role === "admin" && location.pathname.includes("/shop")) {
    return <Navigate to="/admin" replace />;
  }

  // ✅ If none of the conditions matched, render children (protected content)
   return children ? children : <Outlet />;
}

export default CheckAuth;
