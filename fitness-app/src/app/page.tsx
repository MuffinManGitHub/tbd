import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Tell us what feels doable",
    description:
      "Your goals, your schedule, your starting point. No tests and no perfect answers.",
  },
  {
    number: "02",
    title: "Get a plan that fits",
    description:
      "Beginner-friendly movement and food ideas shaped around your real life.",
  },
  {
    number: "03",
    title: "Make it yours as you go",
    description:
      "Check in, make changes, and find a rhythm that feels good to keep.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlanPreview() {
  return (
    <aside className="plan-preview" aria-label="Sample weekly plan preview">
      <div className="plan-preview-header">
        <div>
          <p className="preview-overline">YOUR GOODFORM PLAN</p>
          <h2>A balanced week</h2>
          <p className="preview-subtitle">A realistic place to begin</p>
        </div>
        <span className="sample-badge">SAMPLE</span>
      </div>

      <div className="plan-summary">
        <div className="summary-item">
          <span className="summary-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="4" y="6" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M8 4v4m8-4v4M4 10h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <span><small>MOVEMENT</small><strong>3 sessions</strong></span>
        </div>
        <div className="summary-item">
          <span className="summary-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span><small>SESSION LENGTH</small><strong>15–25 min</strong></span>
        </div>
      </div>

      <div className="plan-list-heading">
        <h3>This week</h3>
        <span>3 ACTIVITIES</span>
      </div>

      <div className="activity-list">
        <div className="activity-row">
          <span className="activity-index">01</span>
          <span className="activity-copy">
            <small>STRENGTH</small>
            <strong>Foundational strength</strong>
            <span>25 min · Beginner</span>
          </span>
        </div>
        <div className="activity-row">
          <span className="activity-index">02</span>
          <span className="activity-copy">
            <small>CONDITIONING</small>
            <strong>Low-impact cardio</strong>
            <span>20 min · Beginner</span>
          </span>
        </div>
        <div className="activity-row">
          <span className="activity-index">03</span>
          <span className="activity-copy">
            <small>RECOVERY</small>
            <strong>Mobility &amp; flexibility</strong>
            <span>15 min · Beginner</span>
          </span>
        </div>
      </div>

      <div className="food-idea">
        <span className="food-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M4 12h16a8 8 0 0 1-16 0Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M7 8c0-1 .7-1.6 1.5-2m4.5 2c0-1 .7-1.6 1.5-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
        <span className="food-copy">
          <small>MEAL INSPIRATION</small>
          <strong>Simple ideas matched to your preferences</strong>
        </span>
      </div>
    </aside>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Goodform home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M16 26s-10-5.8-10-13a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 26 13c0 7.2-10 13-10 13Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M9 16h4l2-4 3 8 2-4h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>goodform</span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <Link className="nav-cta" href="/recommendation">
            Find your starting point <ArrowIcon />
          </Link>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A little more you, every day</p>
          <h1 id="hero-title">
            Feel good
            <br />
            <span>in your own</span>
            <br />
            <em>rhythm.</em>
          </h1>
          <p className="hero-description">
            A kinder way to build healthy habits. Get beginner-friendly
            movement and food ideas that fit your life—not someone else&apos;s
            idea of perfect.
          </p>
          <Link className="primary-button" href="/recommendation">
            Find your starting point <ArrowIcon />
          </Link>
        </div>

        <div className="hero-preview">
          <PlanPreview />
        </div>
      </section>

      <section className="how-section" id="how-it-works" aria-labelledby="how-title">
        <div className="section-heading">
          <p className="eyebrow">A plan that starts with you</p>
          <h2 id="how-title">Small steps. <span>Your kind of progress.</span></h2>
          <p>We&apos;ll help you find a routine that feels realistic, flexible, and yours.</p>
        </div>
        <div className="step-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <p className="privacy-note">
           Your answers help personalize your suggestions. You can update them anytime.
        </p>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" aria-label="Goodform home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M16 26s-10-5.8-10-13a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 26 13c0 7.2-10 13-10 13Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M9 16h4l2-4 3 8 2-4h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>goodform</span>
        </a>
        <p>Wellness, without the all-or-nothing.</p>
      </footer>
    </main>
  );
}
