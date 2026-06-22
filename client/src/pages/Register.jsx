import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, setSession } from "../services/api.js";
import { AuthFrame, Field } from "./Login.jsx";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await api("/auth/register", { method: "POST", body: form });
      setSession(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFrame title="Create your account" subtitle="Start building a sharper career plan today.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full Name" value={form.name} onChange={(name) => setForm({ ...form, name })} />
        <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
        <Field label="Password" type="password" value={form.password} onChange={(password) => setForm({ ...form, password })} />
        {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
        <button className="w-full rounded-lg bg-primary py-3 font-semibold text-slate-950 transition hover:scale-[1.01]" disabled={loading}>
          {loading ? "Creating..." : "Get Started"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">Already have an account? <Link className="text-primary" to="/login">Login</Link></p>
    </AuthFrame>
  );
}
