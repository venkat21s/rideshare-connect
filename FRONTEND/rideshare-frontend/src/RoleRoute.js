import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Wraps a route element and conditionally allows rendering based on the
 * authenticated user and optionally a required role.
 *
 * Props:
 *   user - the current user object (null when not logged in)
 *   role - optional string specifying the only allowed role (e.g. "DRIVER"
 *          or "RIDER"). If omitted any authenticated user is allowed.
 *   children - element(s) to render when checks pass.
 */
function RoleRoute({ user, role, children }) {
  if (!user) {
    // not logged in, send to login page
    return <Navigate to="/login" replace />;
  }
  if (role && user.role !== role) {
    // logged in but wrong role
    return <Navigate to="/" replace />;
  }
  return children;
}

export default RoleRoute;
