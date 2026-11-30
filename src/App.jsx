import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="pb-10 text-center text-sm text-mu">
        © {new Date().getFullYear()} Wesley Oliveira · São Luís, MA
      </footer>
    </>
  )
}
