import { Navigate } from "react-router-dom";
 
// Blocks logged-IN users (login / register pages)
export default function Authguard({ children }) {
  const token = localStorage.getItem("token");
 
  if (token) {
    return <Navigate to="/" />;
  }
 
  return children;
}
 