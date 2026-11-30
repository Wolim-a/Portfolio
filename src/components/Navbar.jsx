const links = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-bd bg-bg">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-bold tracking-tight">
          Wesley<span className="text-ac">.</span>
        </a>
        <div className="hidden gap-6 text-sm text-mu sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-tx">
              {l.label}
            </a>
          ))}
        </div>
        <a href="#contato" className="btn-primary !py-2 !text-sm">
          Contato
        </a>
      </div>
    </nav>
  )
}
