import java from '../assets/tecnologias/skill-icons_java-dark.svg'
import python from '../assets/tecnologias/skill-icons_python-light.svg'
import fastapi from '../assets/tecnologias/skill-icons_fastapi.svg'
import postgresql from '../assets/tecnologias/skill-icons_postgresql-light.svg'
import react from '../assets/tecnologias/skill-icons_react-dark.svg'
import css from '../assets/tecnologias/skill-icons_css.svg'
import docker from '../assets/tecnologias/skill-icons_docker.svg'
import springboot from '../assets/tecnologias/skill-icons_spring-light.svg'
import mysql from '../assets/tecnologias/skill-icons_mysql-dark.svg'
import capp1 from '../assets/pantallazos/Rectangle 7.svg'
import capp2 from '../assets/pantallazos/Rectangle 6.svg'
import capp3 from '../assets/pantallazos/Rectangle 2.svg'


function Projects(){
    return(
        <div id="projects"> 
            <h1>Proyectos Relevantes</h1>
            <div>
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
                <img src={capp1} alt="Captura de pantalla del proyecto" />
                <a href="https://github.com/Gover-W/ProyectoGrado-backend" target="_blank" rel="noopener noreferrer"> <br/>Ver repositorio</a>
                <h3>Tecnologias usadas</h3>
                <img src={python} alt="Python" />            
                <img src={fastapi} alt="FastAPI" />            
                <img src={react} alt="React" />    
                <img src={docker} alt="Docker" /> 
                <img src={css} alt="CSS" /> 
            </div>    
            <div>
                <h3>Foro Academico para la gestion de topicos </h3>
                <p>Desarrollo de scripts y endpoints para una API REST de gestión de tópicos de un foro académico. Construida con Java 17, Spring Boot 3, Spring Data JPA, Spring Security, Flyway y MySQL 8, con control de versiones en Git/GitHub y documentación de los desarrollos realizado</p>
                <img src={capp2} alt="Captura de pantalla del proyecto" />
                <a href="https://github.com/Gover-W/ProyectoGrado-backend" target="_blank" rel="noopener noreferrer"> <br/>Ver repositorio</a>
                <h3>Tecnologias usadas</h3>
                <img src={java} alt="Java" />            
                <img src={springboot} alt="Spring Boot" />            
                <img src={mysql} alt="MySQL" />    
            </div> 
            <div>
                <h3>Biblioteca Spring App con Gutendex</h3>
                <p>Aplicación para la gestión de un catálogo de libros, integrando datos desde la API pública de Gutendex mediante servicios REST y JSON, con consultas sobre base de datos PostgreSQL.</p>
                <img src={capp3} alt="Captura de pantalla del proyecto" />
                <a href="https://github.com/Gover-W/ProyectoGrado-backend" target="_blank" rel="noopener noreferrer"> <br/>Ver repositorio</a>
                <h3>Tecnologias usadas</h3>
                <img src={java} alt="Java" />            
                <img src={springboot} alt="Spring Boot" />            
                <img src={postgresql} alt="PostgreSQL" />    
            </div> 
        </div>
    );
}
export default Projects;