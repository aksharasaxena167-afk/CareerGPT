import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import LandingIcon from "../components/landing/LandingIcon.jsx";
import CareerPreview from "../components/landing/CareerPreview.jsx";
import FeatureCard from "../components/landing/FeatureCard.jsx";

const features = [
  ["chat", "AI Career Chat", "Personalized career guidance and career-related conversations."],
  ["resume", "Resume Analyzer", "Analyze your resume and identify improvement opportunities."],
  ["target", "ATS Checker", "Evaluate your resume against real job requirements."],
  ["spark", "Interview Preparation", "Generate role-specific questions and practice preparation."],
  ["roadmap", "Learning Roadmaps", "Create personalized learning plans for your career path."],
  ["project", "Project Ideas Generator", "Discover practical projects based on your skills and technologies."]
];

const showcase = [["resume", "Resume Analyzer", "Spot the gaps and make every section work harder."], ["target", "ATS Checker", "Understand how your resume fits the role you want."], ["spark", "Interview Preparation", "Turn preparation into confident, role-specific practice."], ["roadmap", "Learning Roadmaps", "See the skills and steps that move you forward."], ["chat", "AI Career Chat", "Get thoughtful guidance whenever you need a second perspective."]];

function ThemeButton() {
  const { theme, setTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";
  return <button type="button" className="landing-theme-button" aria-label={`Switch to ${next} mode`} onClick={() => setTheme(next)}><LandingIcon name={theme === "light" ? "moon" : "sun"} size={17} /><span>{theme === "light" ? "Dark" : "Light"}</span></button>;
}

function LandingNav({ open, setOpen }) {
  const close = () => setOpen(false);
  return <nav className="landing-nav"><div className="landing-nav-inner"><Link to="/" className="landing-logo" onClick={close}>Career<span>GPT</span></Link><button className="landing-menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button><div className={`landing-nav-links ${open ? "is-open" : ""}`}><div className="landing-nav-center"><a href="#features" onClick={close}>Features</a><a href="#how-it-works" onClick={close}>How It Works</a><a href="#about" onClick={close}>About</a></div><div className="landing-nav-actions"><ThemeButton /><Link to="/login" onClick={close}>Login</Link><Link to="/register" className="landing-nav-cta" onClick={close}>Get Started <LandingIcon name="arrow" size={15} /></Link></div></div></div></nav>;
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="landing-page">
    <LandingNav open={menuOpen} setOpen={setMenuOpen} />
    <main>
      <section className="landing-hero"><div className="landing-container landing-hero-grid"><div className="landing-hero-copy"><p className="landing-eyebrow">✦ AI CAREER ASSISTANT</p><h1>Your Personal <span>AI Career Mentor.</span></h1><p className="landing-hero-description">Get career guidance, resume analysis, ATS scoring, interview preparation, personalized learning roadmaps, and project ideas — all in one place.</p><div className="landing-hero-actions"><Link to="/register" className="landing-primary-button">Start Free <span>✦</span></Link><a href="#features" className="landing-secondary-button">Explore Features <LandingIcon name="arrow" size={16} /></a></div><div className="landing-trust-line"><span className="trust-check">✓</span> One focused workspace for your next career move</div></div><CareerPreview /></div></section>
      <section id="features" className="landing-section"><div className="landing-container"><div className="landing-section-heading"><p className="landing-eyebrow">BUILT FOR MOMENTUM</p><h2>Everything You Need to <span>Move Forward</span></h2><p>Your complete career toolkit, designed to help you prepare, improve, and grow.</p></div><div className="landing-feature-grid">{features.map(([icon, title, description]) => <FeatureCard key={title} icon={icon} title={title} description={description} />)}</div></div></section>
      <section id="how-it-works" className="landing-section landing-section-muted"><div className="landing-container"><div className="landing-section-heading"><p className="landing-eyebrow">A CLEARER PATH</p><h2>Your Career Journey, <span>Simplified</span></h2></div><div className="landing-steps">{[["01", "Understand Your Goals", "Explore your career interests and identify areas for improvement."], ["02", "Get Personalized Guidance", "Use CareerGPT's tools for resume analysis, interview preparation, and learning plans."], ["03", "Take Action", "Follow your roadmap, practice your skills, and build meaningful projects."]].map(([number, title, copy]) => <article className="landing-step" key={number}><span className="landing-step-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
      <section id="showcase" className="landing-section"><div className="landing-container"><div className="landing-section-heading"><p className="landing-eyebrow">THE CAREERGPT WORKSPACE</p><h2>One Platform. <span>Multiple Ways to Grow.</span></h2></div><div className="landing-showcase-grid">{showcase.map(([icon, title, copy], index) => <article className={`landing-showcase-card showcase-${index}`} key={title}><div className="landing-showcase-icon"><LandingIcon name={icon} size={20} /></div><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      <section id="about" className="landing-section landing-about"><div className="landing-container landing-about-grid"><div className="landing-section-heading left"><p className="landing-eyebrow">WHY CAREERGPT</p><h2>Your Career Tools, <span>All in One Place.</span></h2><p>Career decisions feel clearer when your tools, context, and next steps live together.</p></div><div className="landing-value-list">{[["01", "Connected Career Workflows", "Access multiple career preparation tools in one platform."], ["02", "Personalized AI Guidance", "Get career-related responses and recommendations using the existing Gemini integration."], ["03", "Organized Career Preparation", "Keep career conversations and relevant information organized through the existing application."]].map(([number, title, copy]) => <div className="landing-value" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div></div></section>
      <section className="landing-cta"><div className="landing-container"><div className="landing-cta-inner"><div><p className="landing-eyebrow">YOUR NEXT MOVE STARTS HERE</p><h2>Ready to Take the Next Step in Your Career?</h2><p>Start building a clearer path toward your career goals with CareerGPT.</p></div><Link to="/register" className="landing-primary-button">Get Started for Free <LandingIcon name="arrow" size={17} /></Link></div></div></section>
    </main>
    <footer className="landing-footer"><div className="landing-container landing-footer-grid"><div><Link to="/" className="landing-logo">Career<span>GPT</span></Link><p>AI-powered tools for clearer career decisions.</p></div><div><h3>Explore</h3><a href="#features">Features</a><a href="#how-it-works">How It Works</a><a href="#about">About</a></div><div><h3>Account</h3><Link to="/login">Login</Link><Link to="/register">Get Started</Link></div></div><div className="landing-container landing-footer-bottom"><span>© {new Date().getFullYear()} CareerGPT</span><span>Built for employability, clarity, and better decisions.</span></div></footer>
  </div>;
}
