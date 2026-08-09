import logoGithub from '../assets/mdi_github.svg';
import logoLinkedin from '../assets/mdi_linkedin.svg';
import logoEmail from '../assets/ic_baseline-email.svg';
import logoDownload from '../assets/mingcute_download-fill.svg';
import cv from '../assets/CV_Juan_Camilo_Aleman_Desarrollador_Junior.pdf'
import perfil from '../assets/Rectangle 1.svg'


function Hero(){
    return(
        <div>
            <h1>Hola, soy Juan Aleman</h1>
            <h2>Software Developer Jr & <br /> Machine Learning Enthusiast</h2>
            <h3>Construyo APIs, automatizo procesos y desarrollo <br /> soluciones de Machine Learning con Python y Java.</h3>
            <img src={perfil} alt="Perfil" />
            <p><i>"si puedes imaginarlo, puedes programarlo"</i> <br/> -Alejandro Sanchez</p>
            <div>
                <a href="https://github.com/gover-w" target="_blank" rel="noopener noreferrer">
                    <img src={logoGithub} alt="GitHub" />
                </a>
                <a href="https://www.linkedin.com/in/alemanjuan12" target="_blank" rel="noopener noreferrer">
                    <img src={logoLinkedin} alt="LinkedIn" />
                </a>
                <a href="mailto:alemanjuan741@gmail.com">
                    <img src={logoEmail} alt="Email" />
                </a>
                <a href="{cv}" download="CV_Juan_Camilo_Aleman.pdf">
                    <img src={logoDownload} alt="Download CV" />
                </a>
            </div>
        </div>
    );
}
export default Hero;