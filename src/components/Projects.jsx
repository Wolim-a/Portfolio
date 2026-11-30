import ProjectCase from './ProjectCase'
import { cases, others } from '../data/projects'

export default function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-6xl px-5 py-14">
      <p className="eyebrow">Cases</p>
      <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Projetos</h2>

      {cases.map((c, i) => (
        <ProjectCase key={c.id} data={c} className={i === 0 ? 'mt-10' : 'mt-20'} />
      ))}

      <div className="mt-16 grid gap-4 sm:grid-cols-2">
        {others.map((o) => (
          <div key={o.title} className="rounded-2xl border border-bd bg-sf p-5">
            <p className="eyebrow">{o.eyebrow}</p>
            <h4 className="mt-1 font-bold">{o.title}</h4>
            <p className="mt-1 text-sm text-mu">{o.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
