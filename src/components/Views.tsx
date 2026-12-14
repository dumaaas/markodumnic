import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { about, profile } from '../data/profile'
import { education, jobs } from '../data/experience'
import { projects, work } from '../data/projects'
import type { Project } from '../data/projects'
import { timeline } from '../data/timeline'
import { skills } from '../data/skills'
import { CodeBlock, valueLines } from './Code'
import type { FileId } from '../files'

type Open = (id: FileId) => void

export function About({ open }: { open: Open }) {
  return (
    <article className="doc">
      <header className="hero">
        <img className="hero__photo" src="/me.webp" alt="Marko Dumnić" width={160} height={160} />
        <div>
          <p className="md-mark"># README.md</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">
            {profile.role} · {profile.years} years · {profile.location}
          </p>
          <p className="badge badge--live">
            <span className="dot" /> {profile.availability}
          </p>
        </div>
      </header>

      <div className="stats">
        <Stat value={`${profile.years}`} label="years of experience" />
        <Stat value={profile.repos} label="repos on GitHub" />
        <Stat value="React · TS" label="main stack" />
        <Stat value="CET" label="timezone" />
      </div>

      <h2 className="md-h2">
        <span className="md-mark">##</span> Hi, I'm Marko
      </h2>
      {about.map((p) => (
        <p className="md-p" key={p.slice(0, 24)}>
          {p}
        </p>
      ))}

      <h2 className="md-h2">
        <span className="md-mark">##</span> Where to look next
      </h2>
      <ul className="md-list">
        <li>
          <button className="link" onClick={() => open('experience')}>experience.ts</button> where I worked and what I did there
        </li>
        <li>
          <button className="link" onClick={() => open('projects')}>projects.tsx</button> things I built, most of them live
        </li>
        <li>
          <button className="link" onClick={() => open('timeline')}>timeline.log</button> what changed for me year by year
        </li>
        <li>
          <button className="link" onClick={() => open('contact')}>contact.css</button> how to reach me
        </li>
      </ul>
    </article>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export function Experience() {
  const lines = useMemo(() => {
    const out: ReactNode[] = [
      <span className="t-com">// Where I worked, newest first.</span>,
      <>
        <span className="t-kw">export const</span> <span className="t-var">jobs</span>
        <span className="t-punc">: </span>
        <span className="t-type">Job</span>
        <span className="t-punc">[] = </span>
      </>,
    ]
    const body = valueLines(jobs, 'ts')
    out[1] = (
      <>
        {out[1]}
        {body[0]}
      </>
    )
    out.push(...body.slice(1))
    out.push(<></>)
    const edu = valueLines(education, 'ts')
    out.push(
      <>
        <span className="t-kw">export const</span> <span className="t-var">education</span>
        <span className="t-punc"> = </span>
        {edu[0]}
      </>,
      ...edu.slice(1),
    )
    return out
  }, [])

  return (
    <div className="split">
      <CodeBlock lines={lines} />
      <aside className="peek">
        <p className="peek__title">Outline</p>
        {jobs.map((j) => (
          <div className="job" key={j.company}>
            <p className="job__period">{j.period}</p>
            <h3 className="job__company">{j.company}</h3>
            <p className="job__role">
              {j.role} · {j.place}
            </p>
            <p className="job__summary">{j.summary}</p>
            <ul>
              {j.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="job">
          <p className="job__period">Education · {education.period}</p>
          <h3 className="job__company">{education.school}</h3>
          <p className="job__role">{education.degree}</p>
        </div>
      </aside>
    </div>
  )
}

export function Projects() {
  const all = [...work, ...projects]
  const tags = useMemo(() => {
    const count = new Map<string, number>()
    all.forEach((p) => p.stack.forEach((s) => count.set(s, (count.get(s) ?? 0) + 1)))
    return [...count.entries()].filter(([, n]) => n > 2).sort((a, b) => b[1] - a[1]).map(([t]) => t)
  }, [])
  const [filter, setFilter] = useState<string | null>(null)
  const pick = (list: Project[]) => (filter ? list.filter((p) => p.stack.includes(filter)) : list)
  const workList = pick(work)
  const ownList = pick(projects)

  return (
    <div className="doc doc--wide">
      <p className="md-mark">{'<Projects />'}</p>
      <h1 className="page-title">Things I built</h1>
      <p className="md-p muted">Products I built at work and for clients, then the things I make on my own time.</p>
      <div className="chips" role="toolbar" aria-label="Filter by technology">
        <button className={`chip ${filter === null ? 'chip--on' : ''}`} onClick={() => setFilter(null)}>
          All · {all.length}
        </button>
        {tags.map((t) => (
          <button key={t} className={`chip ${filter === t ? 'chip--on' : ''}`} onClick={() => setFilter(filter === t ? null : t)}>
            {t}
          </button>
        ))}
      </div>
      {workList.length > 0 && (
        <>
          <h2 className="section-title">
            <span className="t-com">{'// '}</span>Work & client products
          </h2>
          <div className="grid">{workList.map((p) => <Card key={p.name} p={p} />)}</div>
        </>
      )}
      {ownList.length > 0 && (
        <>
          <h2 className="section-title">
            <span className="t-com">{'// '}</span>Built on my own time
          </h2>
          <div className="grid">{ownList.map((p) => <Card key={p.name} p={p} />)}</div>
        </>
      )}
    </div>
  )
}

function Card({ p }: { p: Project }) {
  const href = p.demo ?? p.repo
  return (
    <article className="card">
      {href ? (
        <a className="card__media" href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden>
          <Media p={p} />
        </a>
      ) : (
        <div className="card__media">
          <Media p={p} />
        </div>
      )}
      <div className="card__body">
        {p.company && (
          <p className="card__company">
            {p.company} · {p.role}
          </p>
        )}
        <div className="card__head">
          <h3>{p.name}</h3>
          <span className="card__year">{p.year}</span>
        </div>
        <p>{p.description}</p>
        <div className="card__stack">
          {p.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <div className="card__links">
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer">
              {p.demo.includes('play.google') ? 'Google Play ↗' : 'Live ↗'}
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer">
              Code ↗
            </a>
          )}
          {!p.demo && !p.repo && <span className="card__private">Private, in production</span>}
        </div>
      </div>
    </article>
  )
}

function Media({ p }: { p: Project }) {
  return p.image ? (
    <img src={p.image} alt="" loading="lazy" width={640} height={400} />
  ) : (
    <span className="card__placeholder">{`<${p.name.replace(/[^A-Za-z]/g, '')} />`}</span>
  )
}

export function Timeline() {
  return (
    <div className="doc doc--log">
      <p className="term-line">
        <span className="t-green">marko@portfolio</span>:<span className="t-blue">~</span>$ git log --graph --by-year
      </p>
      <ol className="log">
        {timeline.map((y, i) => (
          <li className="log__year" id={`year-${y.year}`} key={y.year}>
            <div className="log__graph" aria-hidden>
              <span className="log__node" />
              {i < timeline.length - 1 && <span className="log__edge" />}
            </div>
            <div className="log__body">
              <p className="log__meta">
                <span className="t-num">{(y.year * 7919).toString(16).slice(-7)}</span>{' '}
                <span className="log__tag">tag: {y.year}</span>
                {i === 0 && <span className="log__head">HEAD → main</span>}
                <span className="muted"> · {y.repos} new repos</span>
              </p>
              <h3 className="log__title">{y.title}</h3>
              <ul className="log__changes">
                {y.changes.map((c) => (
                  <li key={c.text} className={`log__change log__change--${c.type}`}>
                    <span className="log__sign">{c.type === 'added' ? '+' : '~'}</span>
                    {c.text}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Skills() {
  return <CodeBlock lines={valueLines(skills, 'json')} />
}

export function Contact() {
  const rules: [string, string, string, string][] = [
    ['.email', 'mailto', profile.email, `mailto:${profile.email}`],
    ['.github', 'url', 'github.com/dumaaas', profile.github],
    ['.linkedin', 'url', 'linkedin.com/in/marko-dumnić', profile.linkedin],
  ]
  return (
    <div className="doc">
      <div className="code code--css">
        <p>
          <span className="t-com">/* Email is the fastest way to reach me. */</span>
        </p>
        <br />
        {rules.map(([sel, prop, label, href]) => (
          <div key={sel} className="css-rule">
            <p>
              <span className="t-type">{sel}</span> <span className="t-punc">{'{'}</span>
            </p>
            <p className="css-decl">
              <span className="t-prop">{prop}</span>
              <span className="t-punc">: </span>
              <a className="t-str css-link" href={href} target="_blank" rel="noreferrer">
                "{label}"
              </a>
              <span className="t-punc">;</span>
            </p>
            <p>
              <span className="t-punc">{'}'}</span>
            </p>
          </div>
        ))}
        <div className="css-rule">
          <p>
            <span className="t-type">.me</span> <span className="t-punc">{'{'}</span>
          </p>
          <p className="css-decl">
            <span className="t-prop">location</span>
            <span className="t-punc">: </span>
            <span className="t-str">"{profile.location}"</span>
            <span className="t-punc">;</span>
          </p>
          <p className="css-decl">
            <span className="t-prop">timezone</span>
            <span className="t-punc">: </span>
            <span className="t-num">CET</span>
            <span className="t-punc">;</span>
          </p>
          <p className="css-decl">
            <span className="t-prop">status</span>
            <span className="t-punc">: </span>
            <span className="t-str">"open to remote work"</span>
            <span className="t-punc">;</span>
          </p>
          <p>
            <span className="t-punc">{'}'}</span>
          </p>
        </div>
      </div>
      <div className="contact-actions">
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>
          Send me an email
        </a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </div>
  )
}
