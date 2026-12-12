import { useState } from "react";
import { company, stats, services, expertise, team, secretary, record } from "./data";

const Heron = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="31" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M38 14c-4 0-6 3-6 6 0 3 2 5 2 8 0 4-6 7-10 11-3 3-4 7-3 9l7-5 5 13h2l-3-13c6-3 10-8 10-14 0-4-2-7-2-9l9-2-9-1c0-2-1-3-2-3z"
      fill="currentColor"
    />
    <circle cx="38.6" cy="17.2" r="1.7" className="heron-eye" />
  </svg>
);

const Ripples = () => (
  <svg className="ripples" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    {[90, 170, 260, 360, 470, 590, 720, 860].map((r, i) => (
      <ellipse key={r} cx="800" cy="190" rx={r} ry={r * 0.24} fill="none" stroke="currentColor" strokeWidth="1" opacity={0.3 - i * 0.032} />
    ))}
  </svg>
);

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    setTheme(next);
  };
  return (
    <button className="theme-toggle" onClick={flip} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
      {theme === "dark" ? (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round">{[0,45,90,135,180,225,270,315].map((a) => <line key={a} x1="12" y1="2.5" x2="12" y2="4.8" transform={`rotate(${a} 12 12)`} />)}</g></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
      )}
    </button>
  );
}

export default function App() {
  return (
    <>
      <div className="draft">Draft for review: wording and photos to be confirmed</div>

      <header className="nav">
        <a href="#top" className="brand"><Heron size={34} /><span>Heron Consults</span></a>
        <nav>
          <a href="#services">Services</a>
          <a href="#expertise">Expertise</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </header>

      <section id="top" className="hero">
        <Ripples />
        <div className="wrap hero-grid">
          <div>
            <h1 className="hero-name">Heron Consults</h1>
            <p className="eyebrow hero-eyebrow">Company Limited</p>
            <p className="hero-tagline">Policy that reaches the people it was written for.</p>
            <p className="lead">{company.tagline}.</p>
            <p>{company.intro}</p>
            <div className="cta">
              <a className="btn" href="#contact">Discuss an assignment</a>
              <a className="btn ghost" href="#services">Our services</a>
            </div>
          </div>
          <div className="hero-mark"><Heron size={110} /></div>
        </div>
        <div className="wrap stats">
          {stats.map((s) => (
            <div key={s.label}><strong>{s.num}</strong><span>{s.label}</span></div>
          ))}
        </div>
      </section>

      <section id="services" className="block">
        <div className="wrap">
          <p className="eyebrow"><span className="eyebrow-num">01</span> — What we do</p>
          <h2>Consultancy services</h2>
          <div className="cards">
            {services.map((s, i) => (
              <article key={s.title} className="card">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="block alt">
        <div className="wrap">
          <p className="eyebrow"><span className="eyebrow-num">02</span> — Expertise</p>
          <h2>Where we add most value</h2>
          <div className="exp">
            {expertise.map((e) => (
              <div key={e.title} className="exp-item">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <p className="eyebrow"><span className="eyebrow-num">03</span> — Experience</p>
          <h2>Track record of our lead consultant</h2>
          <ul className="record">
            {record.map((r) => (
              <li key={r.text}><span>{r.year}</span><p>{r.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="block alt">
        <div className="wrap">
          <p className="eyebrow"><span className="eyebrow-num">04</span> — Leadership</p>
          <h2>Lead Consultant</h2>
          {team.map((t) => (
            <article key={t.name} className="profile lead-profile">
              <div className="photo"><img src={t.photo} alt={t.name} /></div>
              <div className="profile-text">
                <h3>{t.name}</h3>
                <p className="role">{t.role}</p>
                <p className="creds divider">{t.creds}</p>
                {t.bio.map((b) => <p key={b.slice(0, 20)}>{b}</p>)}
                <a href={t.link} target="_blank" rel="noreferrer">View full profile →</a>
              </div>
            </article>
          ))}
          <article className="profile minor-profile">
            <div className="photo"><img src="team/mark.jpg" alt={secretary} /></div>
            <div className="profile-text">
              <h3>{secretary}</h3>
              <p className="role divider">Company Secretary</p>
              <p>Responsible for the company's statutory compliance: maintaining the company registers and records, preparing minutes and resolutions, filing statutory returns, and managing official correspondence.</p>
              <p>Mark is a research assistant with skills in research and data analysis (NVivo, SPSS), fieldwork and transcription, and report editing. He is also a website developer.</p>
              <a href="https://marktyson.vercel.app" target="_blank" rel="noreferrer">View profile →</a>
            </div>
          </article>
        </div>
      </section>

      <section id="contact" className="block contact">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow"><span className="eyebrow-num">05</span> — Contact</p>
            <h2>Talk to us about your next assignment</h2>
            <p>We work with government ministries, local governments, development partners, NGOs and academic institutions across Uganda, East Africa and beyond.</p>
          </div>
          <dl>
            <dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            <dt>Office</dt><dd>{company.address}<br />{company.box}</dd>
          </dl>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <span><Heron size={20} /> {company.legal}</span>
          <span>Registered in Uganda · Reg. No. {company.regNo}</span>
        </div>
        <div className="wrap credit">
          <span>Website by <a href="https://marktyson.vercel.app" target="_blank" rel="noreferrer">Mark Tyson</a></span>
        </div>
      </footer>
    </>
  );
}
