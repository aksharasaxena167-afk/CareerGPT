import LandingIcon from "./LandingIcon.jsx";

export default function FeatureCard({ icon, title, description }) {
  return <article className="landing-feature-card"><div className="landing-feature-icon"><LandingIcon name={icon} size={21} /></div><h3>{title}</h3><p>{description}</p><span className="feature-link">Explore <LandingIcon name="arrow" size={15} /></span></article>;
}
