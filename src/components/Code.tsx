import type { ReactNode } from 'react'

// Tiny syntax highlighter: turns a plain JS value into highlighted
// TypeScript or JSON source lines.

type Mode = 'ts' | 'json'

const isIdent = (key: string) => /^[A-Za-z_$][\w$]*$/.test(key)

function scalar(value: unknown, mode: Mode): ReactNode {
  if (typeof value === 'string') {
    const q = mode === 'json' ? '"' : "'"
    return <span className="t-str">{q + value + q}</span>
  }
  if (typeof value === 'number') return <span className="t-num">{value}</span>
  if (typeof value === 'boolean') return <span className="t-kw">{String(value)}</span>
  return <span className="t-kw">null</span>
}

function key(k: string, mode: Mode): ReactNode {
  const text = mode === 'json' || !isIdent(k) ? `"${k}"` : k
  return <span className="t-prop">{text}</span>
}

const isShortArray = (v: unknown[]) =>
  v.every((x) => typeof x !== 'object') && JSON.stringify(v).length < 70

export function valueLines(value: unknown, mode: Mode, indent = 0, prefix: ReactNode = null, suffix = ''): ReactNode[] {
  const pad = '  '.repeat(indent)
  const comma = suffix ? <span className="t-punc">{suffix}</span> : null

  if (Array.isArray(value)) {
    if (isShortArray(value)) {
      return [
        <>
          {pad}
          {prefix}
          <span className="t-punc">[</span>
          {value.map((v, i) => (
            <span key={i}>
              {scalar(v, mode)}
              {i < value.length - 1 && <span className="t-punc">, </span>}
            </span>
          ))}
          <span className="t-punc">]</span>
          {comma}
        </>,
      ]
    }
    const out: ReactNode[] = [
      <>
        {pad}
        {prefix}
        <span className="t-punc">[</span>
      </>,
    ]
    value.forEach((v, i) => out.push(...valueLines(v, mode, indent + 1, null, i < value.length - 1 || mode === 'ts' ? ',' : '')))
    out.push(
      <>
        {pad}
        <span className="t-punc">]</span>
        {comma}
      </>,
    )
    return out
  }

  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).filter(([, v]) => v !== undefined)
    const out: ReactNode[] = [
      <>
        {pad}
        {prefix}
        <span className="t-punc">{'{'}</span>
      </>,
    ]
    entries.forEach(([k, v], i) =>
      out.push(
        ...valueLines(
          v,
          mode,
          indent + 1,
          <>
            {key(k, mode)}
            <span className="t-punc">: </span>
          </>,
          i < entries.length - 1 || mode === 'ts' ? ',' : '',
        ),
      ),
    )
    out.push(
      <>
        {pad}
        <span className="t-punc">{'}'}</span>
        {comma}
      </>,
    )
    return out
  }

  return [
    <>
      {pad}
      {prefix}
      {scalar(value, mode)}
      {comma}
    </>,
  ]
}

export function CodeBlock({ lines }: { lines: ReactNode[] }) {
  return (
    <div className="code">
      {lines.map((line, i) => (
        <div className="code__line" key={i}>
          <span className="code__num">{i + 1}</span>
          <span className="code__text">{line}</span>
        </div>
      ))}
    </div>
  )
}
