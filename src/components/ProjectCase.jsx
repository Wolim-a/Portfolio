import { useState } from 'react'
import BrowserFrame from './BrowserFrame'

export default function ProjectCase({ data, className = '' }) {
  const [active, setActive] = useState(0)
  const current = data.images[active]

  return (
    <article className={`grid items-start gap-10 lg:grid-cols-2 ${className}`}>
      <div className={data.reverse ? 'lg:order-2' : ''}>
        <p className="eyebrow">{data.eyebrow}</p>
        <h3 className="mt-1 text-2xl font-bold tracking-tight">{data.title}</h3>
        <p className="mt-3 text-mu">
          <b className="text-tx">Problema.</b> {data.problem}
        </p>
        <p className="mt-2 text-mu">
          <b className="text-tx">Solução.</b> {data.solution}
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-mu">
          {data.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {data.tags.map((t) => (
            <span key={t} className="chip-static">{t}</span>
          ))}
        </div>
        {data.notes.length > 0 && (
          <p className="mt-4 text-sm text-mu">
            {data.notes.map((n, i) => (
              <span key={n.label}>
                <b className="text-tx">{n.label}:</b> {n.text}
                {i < data.notes.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        )}
      </div>

      <div className={data.reverse ? 'lg:order-1' : ''}>
        <BrowserFrame>
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[460px] w-full object-contain"
          />
        </BrowserFrame>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Telas do projeto">
          {data.images.map((img, i) => (
            <button
              key={img.label}
              type="button"
              className="chip"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {img.label}
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}
