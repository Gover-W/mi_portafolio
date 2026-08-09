import './App.css'
import Hero from './components/Hero'
import NavbarHeader from './components/Navbar'
import AboutMe from './components/AboutMe'
import Projects from './components/Projects'

function App() {

  return (
    <div>
      <div>
        <NavbarHeader/>
      </div>
      <section>
        <Hero/>
      </section>
      <section>
        <Projects/>
      </section>
      <section>
        <AboutMe/>
      </section>
    </div>
  );
}

export default App
