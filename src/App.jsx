import { company, stats, services, joint, team, secretary, record } from "./data";

const Heron = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="31" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M38 14c-4 0-6 3-6 6 0 3 2 5 2 8 0 4-6 7-10 11-3 3-4 7-3 9l7-5 5 13h2l-3-13c6-3 10-8 10-14 0-4-2-7-2-9l9-2-9-1c0-2-1-3-2-3z"
      fill="currentColor"
    />
  </svg>
);

export default function App() {
  return (
    <>
      <div className="draft">Draft for review by James and Tom: wording and photos to be confirmed</div>

      <header className="nav">
        <a href="#top" className="brand"><Heron size={34} /><span>Heron Consults</span></a>
        <nav>
          <a href="#services">Services</a>
          <a href="#expertise">Expertise</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{company.legal}</p>
            <h1>Policy that reaches the people it was written for.</h1>
            <p className="lead">{company.tagline}.</p>
            <p>{company.intro}</p>
            <div className="cta">
              <a className="btn" href="#contact">Discuss an assignment</a>
              <a className="btn ghost" href="#services">Our services</a>
            </div>
          </div>
          <div className="hero-mark"><Heron size={260} /></div>
        </div>
        <div className="wrap stats">
          {stats.map((s) => (
            <div key={s.label}><strong>{s.num}</strong><span>{s.label}</span></div>
          ))}
        </div>
      </section>

      <section id="services" className="block">
        <div className="wrap">
          <p className="eyebrow">What we do</p>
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
          <p className="eyebrow">Joint expertise</p>
          <h2>Two senior consultants, one team</h2>
          <p className="sub">Where James's and Tom's experience overlaps, we can take on larger assignments together and staff them with two senior experts.</p>
          <div className="joint">
            {joint.map((j) => (
              <div key={j.title} className="joint-row">
                <h3>{j.title}</h3>
                <p><b>James</b>{j.james}</p>
                <p><b>Tom</b>{j.tom}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <p className="eyebrow">Experience</p>
          <h2>Our consultants' track record</h2>
          <ul className="record">
            {record.map((r) => (
              <li key={r.text}><span>{r.year}</span><p>{r.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="block alt">
        <div className="wrap">
          <p className="eyebrow">Our people</p>
          <h2>Team</h2>
          <div className="team">
            {team.map((t) => (
              <article key={t.name} className="person">
                <img src={t.photo} alt={t.name} />
                <div>
                  <h3>{t.name}</h3>
                  <p className="role">{t.role}</p>
                  <p className="creds">{t.creds}</p>
                  {t.bio.map((b) => <p key={b.slice(0, 20)}>{b}</p>)}
                  <a href={t.link} target="_blank" rel="noreferrer">Full profile →</a>
                </div>
              </article>
            ))}
          </div>
          <p className="sec"><b>{secretary.name}</b>, {secretary.role}. {secretary.desc}</p>
        </div>
      </section>

      <section id="contact" className="block contact">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Talk to us about your next assignment</h2>
            <p>We work with government ministries, local governments, development partners, NGOs and academic institutions across Uganda, East Africa and beyond.</p>
          </div>
          <dl>
            <dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            <dt>Phone</dt><dd><a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a></dd>
            <dt>Office</dt><dd>{company.address}<br />{company.box}</dd>
          </dl>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <span><Heron size={20} /> {company.legal}</span>
          <span>Registered in Uganda · Reg. No. {company.regNo}</span>
        </div>
      </footer>
    </>
  );
}
