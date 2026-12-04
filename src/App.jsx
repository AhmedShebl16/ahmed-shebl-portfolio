import { useState } from 'react'
import { Mail, ArrowUpRight, Sparkles, Upload, Wand2, ShoppingBag, Menu, X } from 'lucide-react'
import { links, stats, experience, projects, skills } from './data.js'

const nav = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'], ['Room Design', '#room'], ['Skills', '#skills'], ['Contact', '#contact']]

function Visual({ image, tag, alt }) {
  return image
    ? <img className="visual" src={image} alt={alt} loading="lazy" />
    : <div className="visual mono"><span>{tag}</span></div>
}

const GH=()=> <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>
const LI=()=> <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05v5.9h-4v-5.23c0-1.25-.02-2.85-1.74-2.85-1.74 0-2 1.36-2 2.76v5.32h-4z"/></svg>

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">AS<span>.</span></a>
        <nav className={open ? 'open' : ''}>
          {nav.map(([n, h]) => <a key={n} href={h} onClick={() => setOpen(false)}>{n}</a>)}
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <span className="pill"><i /> Open to full-time and remote roles</span>
            <h1>Hi, I'm Ahmed Shebl.<br /><em>Full stack developer</em> building products that ship.</h1>
            <p>I build scalable web apps, ERP and CRM systems, e-commerce platforms and AI agents with Laravel, Django, React and Node.js.</p>
            <div className="cta">
              <a className="btn primary" href="#projects">View my work <ArrowUpRight size={18} /></a>
              <a className="btn" href={`mailto:${links.email}`}><Mail size={18} /> Get in touch</a>
            </div>
          </div>
          <div className="hero-photo">
            <div className="ring" />
            <img src="/img/ahmed.jpg" alt="Ahmed Shebl" />
          </div>
        </section>

        <section className="stats">
          {stats.map(([n, t]) => <div key={t}><b>{n}</b><span>{t}</span></div>)}
        </section>

        <section id="about" className="block">
          <h2>About</h2>
          <p className="lead">I am a full stack developer based in Cairo with a Computer Science degree from Arab Open University. I work across the stack: backend services, admin tools, storefronts and the AI layer on top. I like systems that run real businesses, like orders, stock, bookings and payments, and I care about getting the details right.</p>
        </section>

        <section id="experience" className="block">
          <h2>Experience</h2>
          <div className="timeline">
            {experience.map(e => (
              <article className="card job" key={e.company + e.period}>
                <Visual image={e.image} tag={e.tag} alt={`${e.company} website`} />
                <div>
                  <div className="meta"><span>{e.period}</span><span>{e.place}</span></div>
                  <h3>{e.role} <small>@ {e.company}</small></h3>
                  <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="block">
          <h2>Projects and my role</h2>
          <div className="grid">
            {projects.map(p => (
              <article className="card project" key={p.title}>
                <Visual image={p.image} tag={p.tag} alt={p.title} />
                <h3>{p.title}</h3>
                <div className="role">My role: {p.role}</div>
                <p>{p.text}</p>
                <div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
                {p.href && <a className="link" href={p.href} target="_blank" rel="noreferrer">Visit live <ArrowUpRight size={16} /></a>}
              </article>
            ))}
          </div>
        </section>

        <section id="room" className="block room">
          <div className="room-head">
            <span className="pill"><Sparkles size={14} /> Featured build at Coccarohome</span>
            <h2>Show in your room / Design your room</h2>
            <p className="lead">A customer uploads a photo of their room. The store shows the same room with the product placed in it, or suggests whole pieces that suit the space, so they can see it before they buy.</p>
          </div>
          <div className="steps">
            <div className="card step"><Upload /><h4>1. Upload</h4><p>Take a photo or pick one. The browser resizes it and strips location data. Customers sign in with a phone OTP.</p></div>
            <div className="card step"><Wand2 /><h4>2. AI places it</h4><p>An image model puts the real product into the room at its real size. The decorator agent reads the room, finds fitting products by vector search and picks one per spot.</p></div>
            <div className="card step"><ShoppingBag /><h4>3. Buy or share</h4><p>Add to cart, buy now, download or share the picture. Customers can swap a piece for an alternative and rate the result.</p></div>
          </div>
          <p className="room-note"><b>My part:</b> the Laravel CRM side (API, generation jobs, quotas, admin screen with usage and feedback) and the WooCommerce plugin; plus the Node.js and TypeScript decorator service (vision, pgvector search, product picks and a catalogue sync). Placement rules are set per product category.</p>
          <div className="chips big">{['Laravel 12', 'WooCommerce plugin', 'Node.js', 'TypeScript', 'pgvector', 'AWS Bedrock', 'GPT Image', 'BullMQ'].map(s => <span key={s}>{s}</span>)}</div>
        </section>

        <section id="skills" className="block">
          <h2>Skills</h2>
          <div className="skills">
            {Object.entries(skills).map(([k, v]) => (
              <div className="card" key={k}><h4>{k}</h4><div className="chips">{v.map(s => <span key={s}>{s}</span>)}</div></div>
            ))}
          </div>
        </section>

        <section id="contact" className="block contact">
          <h2>Let's work together</h2>
          <p className="lead">Looking for a developer who can own a feature from database to UI? Send me a message.</p>
          <div className="cta center">
            <a className="btn primary" href={`mailto:${links.email}`}><Mail size={18} /> {links.email}</a>
            <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer"><LI /> LinkedIn</a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer"><GH /> GitHub</a>
          </div>
        </section>
      </main>
      <footer>© 2026 Ahmed Shebl. Built with React.</footer>
    </>
  )
}
