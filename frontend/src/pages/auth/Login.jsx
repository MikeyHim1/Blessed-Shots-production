import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login, loginWithGoogle, syncUserToBackend } from "../../services/authService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      await syncUserToBackend();     // <-- creates user in Prisma DB
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError(null);
    setLoading(true);
    try {
      await loginWithGoogle();
      await syncUserToBackend();
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container" style={{ padding: 24 }}>
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
        <button disabled={loading} type="submit">Login</button>
      </form>

      <button disabled={loading} onClick={handleGoogle}>Continue with Google</button>

      {error ? <p>{error}</p> : null}

      <p>
        No account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
