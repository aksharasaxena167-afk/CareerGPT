import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api } from "../services/api.js";
import { AuthFrame } from "./Login.jsx";

export default function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(60);
  useEffect(() => { const timer = setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000); return () => clearInterval(timer); }, []);
  async function verify(event) { event.preventDefault(); setLoading(true); setError(""); setMessage(""); try { const data = await api("/auth/verify-otp", { method: "POST", body: { email, otp } }); setMessage(data.message); setTimeout(() => navigate("/login", { replace: true }), 1200); } catch (err) { setError(err.message); } finally { setLoading(false); } }
  async function resend() { if (seconds > 0) return; setError(""); try { const data = await api("/auth/resend-otp", { method: "POST", body: { email } }); setMessage(data.message); setSeconds(60); } catch (err) { setError(err.message); } }
  return <AuthFrame title="Verify Your Email" subtitle="We've sent a 6-digit verification code to your email address.">
    <form onSubmit={verify} className="space-y-4"><label className="block"><span className="text-sm text-slate-300">Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="auth-input mt-2 w-full rounded-lg px-4 py-3 outline-none focus:border-primary" required /></label>
      <label className="block"><span className="text-sm text-slate-300">6-digit code</span><input inputMode="numeric" maxLength={6} value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))} className="auth-input mt-2 w-full rounded-lg px-4 py-3 text-center text-2xl tracking-[0.5em] outline-none focus:border-primary" required /></label>
      {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">{error}</p>}{message && <p className="rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary">{message}</p>}
      <button className="w-full rounded-lg bg-primary py-3 font-semibold text-slate-950" disabled={loading}>{loading ? "Verifying..." : "Verify Email"}</button>
    </form><button type="button" onClick={resend} disabled={seconds > 0} className="mt-5 w-full text-center text-sm text-primary disabled:text-slate-500">{seconds > 0 ? `Resend code in ${seconds}s` : "Resend OTP"}</button><p className="mt-4 text-center text-sm text-slate-400"><Link className="text-primary" to="/register">Start over</Link></p>
  </AuthFrame>;
}
