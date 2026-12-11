import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, setSession } from "../services/api.js";
import { ThemeToggle, useTheme } from "../context/ThemeContext.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setTheme } = useTheme();

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await api("/auth/login", { method: "POST", body: form });
      setSession(data.token, data.user);
      await setTheme(data.user.theme || "light", false);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFrame title="Welcome back" subtitle="Log in to continue your career workspace.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
        <Field label="Password" type="password" value={form.password} onChange={(password) => setForm({ ...form, password })} />
        {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
        <button className="w-full rounded-lg bg-primary py-3 font-semibold text-slate-950 transition hover:scale-[1.01]" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">New here? <Link className="text-primary" to="/register">Create an account</Link></p>
    </AuthFrame>
  );
}

export function AuthFrame({ title, subtitle, children }) {
  return (
    <div className="auth-page flex min-h-screen items-center justify-center bg-navy px-4 py-12 text-white">
      <div className="w-full max-w-md">
        <Link to="/" className="auth-back-link">← Back to Home</Link>
        <Link to="/" className="mb-8 block text-center text-3xl font-bold">Career<span className="text-primary">GPT</span></Link>
        <div className="mb-4 flex justify-end"><ThemeToggle compact /></div><div className="glass rounded-lg p-6">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="mt-2 text-sm text-slate-400">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, value, onChange, type = "text", error }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-300">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="auth-input mt-2 w-full rounded-lg px-4 py-3 outline-none transition focus:border-primary"
        required
      />{error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}
