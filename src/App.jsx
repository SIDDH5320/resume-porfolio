import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Services from './components/Services'
import Experience from './components/Experience'
import TechMarquee from './components/TechMarquee'
import Contact from './components/Contact'

export default function App() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Services />
        <Experience />
        <TechMarquee />
        <Contact />
      </main>
    </SmoothScroll>
  )
}
