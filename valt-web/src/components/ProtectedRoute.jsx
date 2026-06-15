import { Navigate } from "react-router-dom";
import useStore from "../store/useStore";

export default function ProtectedRoute({ children }) {
  const token = useStore((state) => state.token);

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}
