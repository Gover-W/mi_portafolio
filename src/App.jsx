import './App.css'
import Hero from './components/Hero'
import NavbarHeader from './components/Navbar'
import AboutMe from './components/AboutMe'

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
        <AboutMe/>
      </section>
    </div>
  );
}

export default App
