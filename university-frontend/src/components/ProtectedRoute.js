
import { Navigate } from "react-router-dom";
import { getUser, isAdmin, isStudent } from "../auth";

export default function ProtectedRoute({ allow, children }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allow === "Admin" && !isAdmin(user)) {
    return <Navigate to="/student" replace />;
  }

  if (allow === "Student" && !isStudent(user)) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}
