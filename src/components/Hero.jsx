import { profile } from '../data/projects'

export default function Hero() {
  return (
    <header id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-20">
      <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-3 text-xl font-semibold text-act">{profile.headline}</p>
      <p className="mt-4 max-w-xl text-lg text-mu">{profile.intro}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href="#projetos" className="btn-primary">Ver projetos</a>
        <a href="#contato" className="btn-outline">Contato</a>
      </div>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-mu">
        {profile.skills.map((s) => (
          <span key={s.label}>
            <b className="text-tx">{s.label}</b> {s.note}
          </span>
        ))}
      </div>
    </header>
  )
}
