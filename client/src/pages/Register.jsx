import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api.js";
import { AuthFrame, Field } from "./Login.jsx";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError(""); setFieldErrors({});
    const name = form.name.trim(); const email = form.email.trim().toLowerCase(); const errors = {};
    if (!/^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u.test(name) || name.length < 2 || name.length > 50) errors.name = "Use 2–50 letters with spaces, hyphens, or apostrophes.";
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email address.";
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(form.password)) errors.password = "Use 8+ characters with uppercase, lowercase, number, and special character.";
    if (Object.keys(errors).length) { setFieldErrors(errors); setLoading(false); return; }
    try {
      const data = await api("/auth/register", { method: "POST", body: { ...form, name, email } });
      navigate("/verify-email", { state: { email: data.email } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFrame title="Create your account" subtitle="Start building a sharper career plan today.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full Name" value={form.name} onChange={(name) => setForm({ ...form, name })} error={fieldErrors.name} />
        <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} error={fieldErrors.email} />
        <div><div className="flex items-end gap-2"><Field label="Password" type={showPassword ? "text" : "password"} value={form.password} onChange={(password) => setForm({ ...form, password })} error={fieldErrors.password} /><button type="button" onClick={() => setShowPassword(!showPassword)} className="mb-1 text-sm text-primary">{showPassword ? "Hide" : "Show"}</button></div><p className="mt-1 text-xs text-slate-500">8+ characters, uppercase, lowercase, number, and special character.</p></div>
        {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
        <button className="w-full rounded-lg bg-primary py-3 font-semibold text-slate-950 transition hover:scale-[1.01]" disabled={loading}>
          {loading ? "Creating..." : "Get Started"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">Already have an account? <Link className="text-primary" to="/login">Login</Link></p>
    </AuthFrame>
  );
}
