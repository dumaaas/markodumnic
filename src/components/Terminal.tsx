import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import type { FileId } from '../files'
import { profile } from '../data/profile'

type Entry = { cmd?: string; out: ReactNode }

const commands: Record<string, FileId> = {
  about: 'about',
  experience: 'experience',
  projects: 'projects',
  timeline: 'timeline',
  skills: 'skills',
  contact: 'contact',
}

const help = (
  <>
    Available commands: <span className="t-green">{Object.keys(commands).join('  ')}</span>{' '}
    <span className="t-green">hire</span> <span className="t-green">clear</span>
  </>
)

export function Terminal({ open, onClose }: { open: (id: FileId) => void; onClose: () => void }) {
  const [history, setHistory] = useState<Entry[]>([
    { out: <>Welcome. Type <span className="t-green">help</span> or click a command below.</> },
  ])
  const [value, setValue] = useState('')
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [history])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') return setHistory([])
    let out: ReactNode
    if (cmd === 'help' || cmd === 'ls') out = help
    else if (cmd === 'hire' || cmd === 'hire-me' || cmd === 'npm run hire-me') {
      out = (
        <>
          Great choice. Opening your email client… or write to{' '}
          <a className="t-str" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </>
      )
      location.href = `mailto:${profile.email}`
    } else if (commands[cmd]) {
      open(commands[cmd])
      out = <>Opened {cmd}.</>
    } else if (cmd === 'whoami') out = <>{profile.name}, {profile.role.toLowerCase()} from {profile.location}</>
    else out = <>command not found: {cmd}. Try <span className="t-green">help</span>.</>
    setHistory((h) => [...h, { cmd, out }])
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    run(value)
    setValue('')
  }

  return (
    <section className="terminal" aria-label="Terminal">
      <div className="terminal__bar">
        <span className="terminal__tab">Terminal</span>
        <span className="terminal__quick">
          {['projects', 'experience', 'timeline', 'hire'].map((c) => (
            <button key={c} onClick={() => run(c)}>
              {c}
            </button>
          ))}
        </span>
        <button className="terminal__close" aria-label="Close terminal" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="terminal__body" ref={bodyRef}>
        {history.map((h, i) => (
          <div key={i}>
            {h.cmd && (
              <p>
                <span className="t-green">marko@portfolio</span>:<span className="t-blue">~</span>$ {h.cmd}
              </p>
            )}
            <p className="terminal__out">{h.out}</p>
          </div>
        ))}
        <form onSubmit={submit} className="terminal__input">
          <label htmlFor="term">
            <span className="t-green">marko@portfolio</span>:<span className="t-blue">~</span>$
          </label>
          <input id="term" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" spellCheck={false} />
        </form>
      </div>
    </section>
  )
}
