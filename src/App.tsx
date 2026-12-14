import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { files, fileById } from './files'
import type { FileId } from './files'
import { About, Contact, Experience, Projects, Skills, Timeline } from './components/Views'
import { Terminal } from './components/Terminal'
import { profile } from './data/profile'
import { timeline } from './data/timeline'
import { skills } from './data/skills'

type Panel = 'explorer' | 'git' | 'extensions'

const views: Record<FileId, (open: (id: FileId) => void) => ReactNode> = {
  about: (open) => <About open={open} />,
  experience: () => <Experience />,
  projects: () => <Projects />,
  timeline: () => <Timeline />,
  skills: () => <Skills />,
  contact: () => <Contact />,
}

const initialFile = (): FileId => {
  const hash = location.hash.slice(1) as FileId
  return files.some((f) => f.id === hash) ? hash : 'about'
}

function useIsMobile() {
  const query = '(max-width: 820px)'
  const [mobile, setMobile] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const mq = matchMedia(query)
    const onChange = () => setMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return mobile
}

function useClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15_000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function App() {
  const isMobile = useIsMobile()
  const time = useClock()
  const [active, setActive] = useState<FileId>(initialFile)
  const [tabs, setTabs] = useState<FileId[]>(() => Array.from(new Set<FileId>(['about', initialFile()])))
  const [panel, setPanel] = useState<Panel>('explorer')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [drawer, setDrawer] = useState(false)
  const [terminal, setTerminal] = useState(true)
  const editorRef = useRef<HTMLDivElement>(null)

  const open = (id: FileId) => {
    setTabs((t) => (t.includes(id) ? t : [...t, id]))
    setActive(id)
    setDrawer(false)
  }

  const close = (id: FileId) => {
    const remaining = tabs.filter((x) => x !== id)
    const next: FileId[] = remaining.length ? remaining : ['about']
    setTabs(next)
    if (id === active) setActive(next[next.length - 1])
  }

  useEffect(() => {
    const onHash = () => {
      const id = location.hash.slice(1) as FileId
      if (files.some((f) => f.id === id)) open(id)
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    history.replaceState(null, '', active === 'about' ? location.pathname : `#${active}`)
    document.title = `${fileById(active).name} · ${profile.name}`
    editorRef.current?.scrollTo({ top: 0 })
  }, [active])

  const showYear = (year: number) => {
    open('timeline')
    setTimeout(() => document.getElementById(`year-${year}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  const pickPanel = (p: Panel) => {
    if (isMobile) {
      setPanel(p)
      setDrawer(true)
      return
    }
    if (p === panel) setSidebarOpen((s) => !s)
    else {
      setPanel(p)
      setSidebarOpen(true)
    }
  }

  const shownTabs = isMobile ? files.map((f) => f.id) : tabs
  const sidebarVisible = isMobile ? drawer : sidebarOpen

  return (
    <div className={`ide ${terminal && !isMobile ? 'ide--terminal' : ''}`}>
      <header className="titlebar">
        <button className="titlebar__menu" aria-label="Open file explorer" onClick={() => setDrawer((d) => !d)}>
          <Icon name="menu" />
        </button>
        <span className="titlebar__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="titlebar__title">
          {fileById(active).name} — marko-dumnic
        </span>
        <a className="titlebar__cta" href={`mailto:${profile.email}`}>
          Hire me
        </a>
      </header>

      <nav className="activity" aria-label="Views">
        <ActivityButton label="Explorer" icon="files" on={sidebarOpen && panel === 'explorer'} onClick={() => pickPanel('explorer')} />
        <ActivityButton label="Source control: my years" icon="git" on={sidebarOpen && panel === 'git'} onClick={() => pickPanel('git')} badge={timeline.length} />
        <ActivityButton label="Extensions: my stack" icon="blocks" on={sidebarOpen && panel === 'extensions'} onClick={() => pickPanel('extensions')} />
        <span className="activity__spacer" />
        <a className="activity__btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
          <Icon name="github" />
        </a>
        <a className="activity__btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <Icon name="linkedin" />
        </a>
        <a className="activity__btn" href={`mailto:${profile.email}`} aria-label="Email" title="Email">
          <Icon name="mail" />
        </a>
      </nav>

      {isMobile && drawer && <div className="scrim" onClick={() => setDrawer(false)} />}

      <aside className={`sidebar ${sidebarVisible ? '' : 'sidebar--hidden'} ${isMobile ? 'sidebar--drawer' : ''}`}>
        {isMobile && (
          <div className="sidebar__tabs">
            {(['explorer', 'git', 'extensions'] as Panel[]).map((p) => (
              <button key={p} className={p === panel ? 'on' : ''} onClick={() => setPanel(p)}>
                {p === 'explorer' ? 'Files' : p === 'git' ? 'Years' : 'Stack'}
              </button>
            ))}
          </div>
        )}
        {panel === 'explorer' && (
          <>
            <p className="sidebar__title">Explorer</p>
            <p className="tree__folder">
              <Icon name="chevron" /> MARKO-DUMNIC
            </p>
            <ul className="tree">
              {files.map((f) => (
                <li key={f.id}>
                  <button className={`tree__file ${active === f.id ? 'tree__file--on' : ''}`} onClick={() => open(f.id)}>
                    <FileIcon id={f.id} />
                    {f.name}
                    <span className="tree__label">{f.label}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="sidebar__card">
              <img src="/me.webp" alt="" width={40} height={40} />
              <div>
                <strong>{profile.name}</strong>
                <span>
                  <i className="dot" /> Open to work
                </span>
              </div>
            </div>
          </>
        )}
        {panel === 'git' && (
          <>
            <p className="sidebar__title">Source control</p>
            <p className="sidebar__hint">One commit per year. Click to see what changed.</p>
            <ul className="commits">
              {timeline.map((y) => (
                <li key={y.year}>
                  <button onClick={() => showYear(y.year)}>
                    <span className="commits__year">{y.year}</span>
                    <span className="commits__title">{y.title}</span>
                    <span className="commits__count">+{y.repos}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {panel === 'extensions' && (
          <>
            <p className="sidebar__title">Extensions · installed</p>
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="ext">
                <p className="ext__group">{group.replace(/([A-Z])/g, ' $1')}</p>
                <ul>
                  {items.map((s) => (
                    <li key={s}>
                      <span className="ext__icon">{s.slice(0, 2)}</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <button className="link sidebar__more" onClick={() => open('skills')}>
              Open skills.json
            </button>
          </>
        )}
      </aside>

      <main className="editor">
        <div className="tabs" role="tablist">
          {shownTabs.map((id) => {
            const f = fileById(id)
            return (
              <div key={id} className={`tab ${active === id ? 'tab--on' : ''}`}>
                <button role="tab" aria-selected={active === id} className="tab__btn" onClick={() => open(id)}>
                  <FileIcon id={id} />
                  {isMobile ? f.label : f.name}
                </button>
                {!isMobile && (
                  <button className="tab__close" aria-label={`Close ${f.name}`} onClick={() => close(id)}>
                    ×
                  </button>
                )}
              </div>
            )
          })}
        </div>
        <div className="breadcrumbs">
          marko-dumnic <span>›</span> {fileById(active).name}
        </div>
        <div className="editor__body" ref={editorRef} key={active}>
          {views[active](open)}
        </div>
      </main>

      {!isMobile && terminal && <Terminal open={open} onClose={() => setTerminal(false)} />}

      <footer className="statusbar">
        <span className="statusbar__item statusbar__item--accent">
          <Icon name="branch" /> main
        </span>
        <span className="statusbar__item">
          <i className="dot" /> Open to work
        </span>
        <span className="statusbar__item hide-sm">{profile.location}</span>
        <span className="statusbar__spacer" />
        {!isMobile && !terminal && (
          <button className="statusbar__item" onClick={() => setTerminal(true)}>
            Terminal
          </button>
        )}
        <span className="statusbar__item hide-sm">{fileById(active).ext === 'TSX' || fileById(active).ext === 'TS' ? 'TypeScript React' : fileById(active).label}</span>
        <span className="statusbar__item">{time} CET</span>
      </footer>
    </div>
  )
}

function ActivityButton(props: { label: string; icon: string; on: boolean; onClick: () => void; badge?: number }) {
  return (
    <button className={`activity__btn ${props.on ? 'activity__btn--on' : ''}`} aria-label={props.label} title={props.label} onClick={props.onClick}>
      <Icon name={props.icon} />
      {props.badge ? <span className="activity__badge">{props.badge}</span> : null}
    </button>
  )
}

export function FileIcon({ id }: { id: FileId }) {
  const f = fileById(id)
  return (
    <span className="file-icon" style={{ color: f.color }} aria-hidden>
      {f.ext}
    </span>
  )
}

const paths: Record<string, string> = {
  files: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6',
  git: 'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9',
  blocks: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7',
  mail: 'M4 5h16v14H4zM4 6l8 7 8-7',
  menu: 'M4 6h16M4 12h16M4 18h16',
  chevron: 'M6 9l6 6 6-6',
  branch: 'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9',
  github:
    'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
  linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
}

export function Icon({ name }: { name: string }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[name]} />
    </svg>
  )
}
