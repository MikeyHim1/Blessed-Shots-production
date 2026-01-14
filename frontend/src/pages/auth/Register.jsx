import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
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

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // Firebase email/password registration
      await register(email, password);

      // Email verification is already triggered inside authService.register
      // Redirect to login so user can sign in after verification
      navigate("/login");
    } catch (err) {
      setError(err?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-black text-white px-6 py-24 min-h-screen">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold tracking-tight">
          Create an account
        </h1>

        <p className="mt-2 text-white/60 text-sm">
          Register to access viewer and creator features.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm text-white/70">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="mt-2 w-full px-4 py-3 bg-zinc-900 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-red-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-white/70">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              className="mt-2 w-full px-4 py-3 bg-zinc-900 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-red-500"
              required
            />
          </div>

          {/* Error */}
          {error && (
            <div className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-red-500 text-white font-semibold hover:bg-red-600 transition disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-sm text-white/60">
          Already have an account?{" "}
          <Link to="/login" className="text-red-500 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
