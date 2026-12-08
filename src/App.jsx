import { links, stats, experience, projects, skills } from './data.js'

const pad = n => String(n + 1).padStart(2, '0')

export default function App() {
  return (
    <>
      <header className="top">
        <a href="#top" className="mark">A. Shebl</a>
        <nav>
          <a href="#work">Work</a><a href="#projects">Projects</a><a href="#stack">Stack</a><a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="label">Full stack developer / Cairo, Egypt</p>
            <h1>I build the <i>systems</i> behind online businesses.</h1>
            <p className="intro">Orders, stock, bookings, payments, and lately the AI layer on top. Laravel, Django, React and Node.js, shipped end to end.</p>
            <p className="avail"><span />Open to full-time and remote roles</p>
          </div>
          <figure className="portrait">
            <img src="/img/ahmed.jpg" alt="Ahmed Shebl" />
            <figcaption>Ahmed Shebl, 2026</figcaption>
          </figure>
        </section>

        <section className="facts">
          {stats.map(([n, t]) => <div key={t}><b>{n}</b><span>{t}</span></div>)}
        </section>

        <section className="about">
          <p className="label">About</p>
          <p className="big">Computer Science graduate of Arab Open University. I like software that runs a real business: the till, the stock count, the booking calendar. I take a feature from the database to the screen, and I care about the boring details that keep it working.</p>
        </section>

        <section id="work">
          <h2><span className="label">01</span> Work</h2>
          {experience.map((e, i) => (
            <article className="job" key={e.company + e.period}>
              <div className="job-text">
                <span className="idx">{pad(i)}</span>
                <h3>{e.company}</h3>
                <p className="role">{e.role}</p>
                <p className="label">{e.period} / {e.place}</p>
                <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
              </div>
              <figure>
                <img src={e.image} alt={`${e.company} website`} loading="lazy" />
                <figcaption><a href={`https://${e.site}`} target="_blank" rel="noreferrer">{e.site} ↗</a></figcaption>
              </figure>
            </article>
          ))}
        </section>

        <section id="projects">
          <h2><span className="label">02</span> Projects, and what I did</h2>
          <div className="plist">
            {projects.map((p, i) => (
              <article className="proj" key={p.title}>
                <span className="idx">{pad(i)}</span>
                <div className="pbody">
                  <h3>{p.title}</h3>
                  <p className="label">My role / {p.role}</p>
                  <p>{p.text}</p>
                  <p className="stack">{p.stack.join('  ·  ')}</p>
                  {p.href && <a className="ulink" href={p.href} target="_blank" rel="noreferrer">{p.live ? 'Visit live' : p.linkLabel || p.href.replace('https://', '')} ↗</a>}
                </div>
                {p.image
                  ? <figure className={p.logo ? 'logo' : p.tall ? 'logo tall' : undefined}><img src={p.image} alt={p.title} loading="lazy" /></figure>
                  : <div className="noimg"><span>Private / internal project</span></div>}
              </article>
            ))}
          </div>
          <p className="client-note">Also currently working with <a href="https://www.coccarohome.com" target="_blank" rel="noreferrer">Coccaro Home</a>, a home-goods store in Cairo.</p>
        </section>

        <section id="stack">
          <h2><span className="label">03</span> Stack</h2>
          <dl className="skills">
            {Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(', ')}</dd></div>)}
          </dl>
        </section>

        <section id="contact" className="contact">
          <p className="label">04 / Contact</p>
          <h2>Have something to build?</h2>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <a className="mail phone" href={`tel:${links.phone}`}>{links.phoneText}</a>
          <p className="elsewhere"><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a></p>
        </section>
      </main>
      <footer>Ahmed Shebl, 2026. Set in Fraunces and Inter Tight.</footer>
    </>
  )
}
