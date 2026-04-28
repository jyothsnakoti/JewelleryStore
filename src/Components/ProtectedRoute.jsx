// import { useContext } from "react";
// import { LoginContext } from "../Contexts/LoginContext";
// import { Navigate } from "react-router-dom";

// function ProtectedRoute({ children, adminOnly = false }) {
//   const { user } = useContext(LoginContext);

//   if (!user) return <Navigate to="/login" />; // not logged in
//   if (adminOnly && user.role !== "admin") return <Navigate to="/" />; // not admin

//   return children;
// }

// export default ProtectedRoute;

// import { useContext } from "react";
// import { Navigate } from "react-router-dom";
// import { LoginContext } from "../Contexts/LoginContext";

// const ProtectedRoute = ({ children, adminOnly = false }) => {
//   const { user } = useContext(LoginContext);

//   if (!user) {
//     // Not logged in
//     return <Navigate to="/login" replace />;
//   }

//   if (adminOnly && user.role !== "admin") {
//     // Logged in but not admin
//     return <Navigate to="/" replace />; // redirect to home
//   }

//   return children;
// };

// export default ProtectedRoute;

import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { LoginContext } from "../Contexts/LoginContext";

// role = "admin" or "customer"
const ProtectedRoute = ({ children, role }) => {
  const { user } = useContext(LoginContext);

  if (!user) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    // Logged in but wrong role
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
