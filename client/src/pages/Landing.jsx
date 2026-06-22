import React from "react";
import { Link } from "react-router-dom";

const features = ["AI Chat", "Resume Analysis", "ATS Checking", "Interview Prep", "Learning Roadmaps", "Project Ideas"];

export default function Landing() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-bold">Career<span className="text-primary">GPT</span></Link>
        <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#about" className="hover:text-white">About</a>
          <Link to="/login" className="hover:text-white">Login</Link>
          <Link to="/register" className="rounded-lg bg-primary px-4 py-2 font-semibold text-slate-950 transition hover:scale-[1.02]">Get Started</Link>
        </div>
      </nav>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.22),transparent_28%),radial-gradient(circle_at_85%_10%,rgba(34,197,94,0.18),transparent_30%)]" />
        <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">AI Career Assistant</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">Your Personal AI Career Mentor</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Get career guidance, resume analysis, ATS scoring, interview preparation, personalized learning roadmaps, and project idea recommendations powered by AI.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="rounded-lg bg-primary px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">Start Free</Link>
              <a href="#features" className="rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-primary">Explore Features</a>
            </div>
          </div>
          <div className="glass rounded-lg p-5 shadow-glow">
            <div className="rounded-lg bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">CareerGPT response</p>
              <h2 className="mt-3 text-2xl font-semibold">Full Stack Developer Plan</h2>
              <div className="mt-5 space-y-3 text-sm text-slate-300">
                {["Master JavaScript, React, Node.js, Express, MongoDB", "Plan 3 portfolio-worthy project ideas", "Practice DSA and system design weekly", "Tailor resume for each job description"].map((item) => (
                  <div key={item} className="rounded-md border border-white/10 bg-white/5 p-3">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold">Features</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature} className="glass rounded-lg p-6 transition hover:-translate-y-1 hover:border-primary/40">
              <h3 className="text-xl font-semibold">{feature}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">Focused AI workflows that turn career uncertainty into clear, practical next steps.</p>
            </div>
          ))}
        </div>
      </section>
      <section id="about" className="border-y border-white/10 bg-sidebar/60 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {["Ask", "Analyze", "Improve"].map((step, index) => (
            <div key={step}>
              <p className="text-primary">0{index + 1}</p>
              <h3 className="mt-2 text-2xl font-semibold">{step}</h3>
              <p className="mt-3 text-slate-400">Use guided AI modules to understand your current position, fix gaps, and build momentum.</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {["The resume feedback was sharper than anything I got from generic tools.", "Roadmaps helped me stop jumping between random tutorials.", "Interview prep finally gave me answers I could say out loud."].map((quote) => (
            <blockquote key={quote} className="glass rounded-lg p-6 text-slate-300">{quote}</blockquote>
          ))}
        </div>
      </section>
      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">CareerGPT. Built for employability, clarity, and better decisions.</footer>
    </div>
  );
}
