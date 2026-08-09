import java from '../assets/tecnologias/skill-icons_java-dark.svg'
import python from '../assets/tecnologias/skill-icons_python-light.svg'
import fastapi from '../assets/tecnologias/skill-icons_fastapi.svg'
import postgresql from '../assets/tecnologias/skill-icons_postgresql-light.svg'
import react from '../assets/tecnologias/skill-icons_react-dark.svg'
import css from '../assets/tecnologias/skill-icons_css.svg'
import docker from '../assets/tecnologias/skill-icons_docker.svg'
import springboot from '../assets/tecnologias/skill-icons_spring-light.svg'
import mysql from '../assets/tecnologias/skill-icons_mysql-dark.svg'
import javascrpt from '../assets/tecnologias/skill-icons_javascript.svg'
import html5 from '../assets/tecnologias/skill-icons_html.svg'
import bootstrap from '../assets/tecnologias/skill-icons_bootstrap.svg'
import cpp from '../assets/tecnologias/skill-icons_cpp.svg'
import vs from '../assets/tecnologias/skill-icons_visualstudio-light.svg'
import github from '../assets/tecnologias/skill-icons_github-dark.svg'
import notion from '../assets/tecnologias/skill-icons_notion-light.svg'
import vscode from '../assets/tecnologias/skill-icons_vscode-light.svg'
import linux from '../assets/tecnologias/skill-icons_linux-light.svg'
import aiscript from '../assets/tecnologias/skill-icons_aiscript-light.svg'

function Stack(){
    return(
        <div id="stack">
            <h1>STACK TECNOLOGICO</h1>
            <div>
                <section>
                    <h2>FRONTEND</h2>
                    <img src={react} alt="React" />
                    <img src={javascrpt} alt="JavaScript" />
                    <img src={html5} alt="HTML5" />
                    <img src={css} alt="CSS" />
                    <img src={bootstrap} alt="Bootstrap" />
                </section>
                <section>
                    <h2>BACKEND</h2>
                    <img src={java} alt="Java" />
                    <img src={python} alt="Python" />
                    <img src={fastapi} alt="FastAPI" />
                    <img src={springboot} alt="Spring Boot" />
                    <img src={mysql} alt="MySQL" />
                    <img src={postgresql} alt="PostgreSQL" />
                </section>
                <section>
                    <h2>HERRAMIENTAS</h2>
                    <img src={vs} alt="Visual Studio" />
                    <img src={github} alt="GitHub" />
                    <img src={notion} alt="Notion" />
                    <img src={vscode} alt="VS Code" />
                    <img src={linux} alt="Linux" />
                    <img src={cpp} alt="C++" />
                    <img src={docker} alt="Docker" />
                    <img src={postgresql} alt="PostgreSQL" />
                    <img src={aiscript} alt="Linux" />

                </section>
            </div>
        </div>
    );

}
export default Stack;