import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Nav from './components/Nav.jsx'
import Project from './components/Project.jsx'
import Skills from './components/Skills.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <main className="page-width">
        <Project />
        <Skills />
        <About />
      </main>
      <Footer />
    </>
  )
}
