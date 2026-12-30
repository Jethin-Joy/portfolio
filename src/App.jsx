import { useState } from 'react'
import { profile, skills, projects, education } from './portfolio.js'

const endpoints = {
  '/about': { name: profile.name, role: profile.role, },
  '/skills': skills,
  '/education': education,
}

function Explorer() {
  const [path, setPath] = useState('/about')
  return (
    <div className="explorer">
      <div className="tabs" role="group" aria-label="Choose what to fetch">
        {Object.keys(endpoints).map((p) => (
          <button key={p} aria-pressed={p === path} onClick={() => setPath(p)}>GET {p}</button>
        ))}
      </div>
      <p className="status">200 OK</p>
      <pre aria-live="polite"><span key={path}>{JSON.stringify(endpoints[path], null, 2)}</span></pre>
    </div>
  )
}

const Link = ({ href, children, className }) =>
  href ? <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a> : null

// Scroll in script so navigation also works inside sandboxed previews.
const go = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
const Jump = ({ to, children, className }) => (
  <a className={className} href={`#${to}`} onClick={go(to)}>{children}</a>
)

function Email() {
  const [copied, setCopied] = useState(false)
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => setCopied(true)).catch(() => {})
  return (
    <p className="email">
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <button onClick={copy}>{copied ? 'Copied' : 'Copy email'}</button>
    </p>
  )
}

export default function App() {
  return (
    <>
      <header className="wrap nav">
        <strong>{profile.name}</strong>
        <nav>
          <Jump to="about">About</Jump>
          <Jump to="skills">Skills</Jump>
          <Jump to="work">Projects</Jump>
          <Jump to="education">Education</Jump>
          <Jump to="contact">Contact</Jump>
        </nav>
      </header>

      <main>
        <section className="wrap hero">
          <div>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <Jump to="work" className="button">See my projects</Jump>
              <Jump to="contact" className="button ghost">Contact me</Jump>
            </div>
          </div>
          <Explorer />
        </section>

        <section id="about" className="wrap row">
          <h2>About me</h2>
          <div>
          <p className="lead">{profile.about}</p>
          </div>
        </section>

        <section id="skills" className="wrap row">
          <h2>Skills</h2>
          <div>
          <ul className="chips big">{skills.map((k) => <li key={k}>{k}</li>)}</ul>
          </div>
        </section>

        <section id="work" className="wrap row">
          <h2>Projects</h2>
          <div>
          {projects.map((p) => (
            <article className="project" key={p.title}>
              <div>
                <h3>{p.title}</h3>
              </div>
              <div>
                <p>{p.summary}</p>
                <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <p className="links"><Link href={p.code}>View code</Link><Link href={p.live}>Open app</Link></p>
              </div>
            </article>
          ))}
          </div>
        </section>

        <section id="education" className="wrap row">
          <h2>Education</h2>
          <div>
          <h3>{education.degree}</h3>
          <p>{education.field}, {education.status.toLowerCase()}</p>
          </div>
        </section>
      </main>

      <footer id="contact" className="wrap row">
        <h2>Contact</h2>
        <div>
        <p>{profile.contact}</p>
        <Email />
        <p className="links"><Link href={profile.github}>GitHub</Link><Link href={profile.linkedin}>LinkedIn</Link></p>
        <p className="copy">© 2026 {profile.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
