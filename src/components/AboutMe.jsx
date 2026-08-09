import perfil from '../assets/Rectangle 1.svg'
import punto from '../assets/Ellipse 1.svg'
import flecha from '../assets/Vector.svg'

function AboutMe(){
    return(
        <div id="about-me">
            <h1>SOBRE MI</h1>
            <p>Ingeniero de Sistemas próximo a graduarse, apasionado por el desarrollo backend,
            las APIs y la inteligencia artificial. Me gusta construir soluciones escalables y aprender nuevas tecnologías constantemente.</p>
            <img src={perfil} alt="Perfil" />
          
            <h2>FORMACION</h2>
              <div>
                <img src={punto} alt="Punto" />
                <img src={flecha} alt="Flecha" />
            </div>
            <h4>Bachiller Academico -2021</h4>
            <p>Institucion Educativa Maria Auxiliadora de Galapa</p>
              <div>
                <img src={punto} alt="Punto" />
                <img src={flecha} alt="Flecha" />
            </div>
            <h4>Tecnico Ambiental -2021</h4>
            <p>Sena</p>
              <div>
                <img src={punto} alt="Punto" />
                <img src={flecha} alt="Flecha" />
            </div>
            <h4>Oracle next Education: Backend - FT-2 -2024 </h4>
            <p>Oracle + Alura latam</p>
              <div>
                <img src={punto} alt="Punto" />
                <img src={flecha} alt="Flecha" />
            </div>
            <h4>Oracle next Education: Tech IA Builder -2026</h4>
            <p>Oracle + Alura latam</p>
              <div>
                <img src={punto} alt="Punto" />
                <img src={flecha} alt="Flecha" />
            </div>
            <h4>Ingeniero de Sistemas -2026</h4>
            <p>Universidad Autonoma del Caribe - Barranquilla, Colombia</p>
        </div>
    );
}
export default AboutMe;