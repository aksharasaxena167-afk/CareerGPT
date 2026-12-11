import { useEffect, useState } from "react";
import { api, clearSession, getUser, setSession } from "../services/api.js";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Profile() {
  const [user, setUser] = useState(getUser() || {});
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    api("/auth/me").then((data) => setUser(data.user)).catch(() => {});
  }, []);

  async function update(event) {
    event.preventDefault();
    const data = await api("/auth/profile", { method: "PUT", body: { name: user.name, email: user.email, password, theme } });
    setSession(data.token, data.user);
    setUser(data.user);
    setPassword("");
    setMessage("Profile updated");
  }

  async function remove() {
    if (!window.confirm("Delete your account permanently?")) return;
    await api("/auth/profile", { method: "DELETE" });
    clearSession();
    window.location.href = "/";
  }

  return (
    <div className="max-w-2xl space-y-6">
      <form onSubmit={update} className="glass rounded-lg p-5">
        <h2 className="text-xl font-semibold">Profile</h2>
        <div className="mt-5 grid gap-4">
          <input value={user.name || ""} onChange={(event) => setUser({ ...user, name: event.target.value })} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-primary" />
          <input value={user.email || ""} onChange={(event) => setUser({ ...user, email: event.target.value })} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-primary" />
          <input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="New password" type="password" className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-primary" />
        </div>
        <p className="mt-4 text-sm text-slate-400">Joined: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Recently"}</p>
        {message && <p className="mt-3 text-sm text-primary">{message}</p>}
        <button className="mt-5 rounded-lg bg-primary px-5 py-3 font-semibold text-slate-950">Update Profile</button>
      </form>
      <button onClick={remove} className="rounded-lg border border-red-400/30 px-5 py-3 text-red-300 transition hover:bg-red-500/10">Delete Account</button>
      <section className="glass rounded-lg p-5"><h2 className="text-xl font-semibold">Theme preference</h2><p className="mt-2 text-sm text-slate-400">Choose the appearance used across CareerGPT.</p><div className="mt-4 flex gap-3"><button type="button" onClick={() => setTheme("light")} className={`rounded-lg border px-4 py-2 ${theme === "light" ? "border-primary bg-primary/15 text-primary" : "border-white/10 text-slate-300"}`}>☀️ Light</button><button type="button" onClick={() => setTheme("dark")} className={`rounded-lg border px-4 py-2 ${theme === "dark" ? "border-primary bg-primary/15 text-primary" : "border-white/10 text-slate-300"}`}>🌙 Dark</button></div></section>
    </div>
  );
}
