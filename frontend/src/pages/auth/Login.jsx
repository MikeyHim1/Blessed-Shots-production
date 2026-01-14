import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const email = form.email.trim();
    const password = form.password;

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    try {
      setLoading(true);
      await authService.login(email, password);
      navigate("/"); // or your viewer/creator dashboard later
    } catch (err) {
      setError(err?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-black text-white px-6 py-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-2 text-white/60 text-sm">
          Access your library, uploads, and dashboards.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-4">
          <div>
            <label className="block text-sm text-white/70">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="mt-2 w-full px-4 py-3 bg-zinc-900 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm text-white/70">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Your password"
              className="mt-2 w-full px-4 py-3 bg-zinc-900 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-red-500"
            />
          </div>

          {error && (
            <div className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          <button
            disabled={loading}
            className="w-full px-6 py-3 bg-red-500 text-white font-semibold hover:bg-red-600 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <button
            type="button"
            onClick={async () => {
              try {
                await authService.loginWithGoogle();
                navigate("/");
              } catch (err) {
                setError(err.message || "Google sign-in failed");
              }
            }}
            className="w-full mt-4 px-6 py-3 border border-white/20 text-white hover:border-white transition"
          >
          Continue with Google
          </button>
        </form>

        <p className="mt-6 text-sm text-white/60">
          No account yet?{" "}
          <Link to="/register" className="text-red-500 hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
