import { profile } from '../data/projects'

export default function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-5 py-14">
      <div className="max-w-3xl">
        <p className="eyebrow">Sobre</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight">Quem sou</h2>
        <p className="mt-3 text-lg text-mu">{profile.about}</p>
      </div>
    </section>
  )
}
