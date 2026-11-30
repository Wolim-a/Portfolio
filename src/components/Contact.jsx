import { profile } from '../data/projects'

export default function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-6xl px-5 pb-16">
      <div className="rounded-3xl bg-ac p-10 text-center text-[#1c1008]">
        <h2 className="text-3xl font-extrabold tracking-tight">Vamos conversar?</h2>
        <p className="mx-auto mt-2 max-w-xl">
          Procuro estágio em desenvolvimento, com abertura para produto, interfaces e outras áreas de tecnologia. Fico feliz em mostrar os projetos com mais detalhes.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn bg-[#1c1008] text-white">
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  )
}
