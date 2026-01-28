import AppRouter from "./router/AppRouter";
import useAuth from "./hooks/useAuth";
import { useEffect } from "react";
//na user,role,isauthenticated
const App = () => {
  const { loading, user, role, isAuthenticated } = useAuth();
//toa use effect
  useEffect(() => {
    if (!loading && isAuthenticated) {
      console.log("✅ Backend user:", user);
      console.log("🔐 User role:", role);
    }
  }, [loading, isAuthenticated, user, role]);

  if (loading) {
    return <div style={{ padding: 40 }}>Loading…</div>;
  }

  return <AppRouter />;
};

export default App;
