import java from '../assets/tecnologias/skill-icons_java-dark.svg'
import python from '../assets/tecnologias/skill-icons_python-light.svg'
import fastapi from '../assets/tecnologias/skill-icons_fastapi.svg'
import postgresql from '../assets/tecnologias/skill-icons_postgresql-light.svg'
import react from '../assets/tecnologias/skill-icons_react-dark.svg'
import css from '../assets/tecnologias/skill-icons_css.svg'
import docker from '../assets/tecnologias/skill-icons_docker.svg'
import springboot from '../assets/tecnologias/skill-icons_spring-light.svg'
import mysql from '../assets/tecnologias/skill-icons_mysql-dark.svg'
import flyway from '../assets/tecnologias/skill-icons_dotnet.svg'

function Projects(){
    return(
        <div>
            <h1>Proyectos Relevantes</h1>
            <h3>Sistema de Gestión y Predicción de Inventarios con Machine Learning</h3>
            <p>Sistema inteligente para la gestión de inventarios en farmacias PYMES, que predice la demanda de medicamentos</p>
            <ul>
                <li>precisión superior al 80%, MAPE ≤ 20% </li>
                <li>modelos de aprendizaje supervisado en Python y scikit-learn.</li>
                <li>Incluye API REST con FastAPI </li>
                <li>Base de datos PostgreSQL</li>
                <li>Autenticación JWT</li>
                <li>Despliegue en Docker.</li>
            </ul>
            <img></img>
            <a href="https://github.com/Gover-W/ProyectoGrado-backend" target="_blank" rel="noopener noreferrer"> Ver repositorio</a>
            <h3>Tecnologias usadas</h3>
            <img src={python} alt="Python" />            
            <img src={fastapi} alt="FastAPI" />            
            <img src={react} alt="React" />    
            <img src={docker} alt="Docker" /> 
            <img src={css} alt="CSS" /> 
        </div>    
    );
}
export default Projects;