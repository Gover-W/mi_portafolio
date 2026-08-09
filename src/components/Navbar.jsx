function NavbarHeader(){
    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      };

    const handleLanguageToggle = () => {
        // Aquí puedes implementar la lógica para cambiar el idioma de tu aplicación
        console.log('Idioma cambiado');
      } 
      
    const handleThemeToggle = () => {
        
        console.log('Tema cambiado');
      }  

    return(
        <nav>
            <div className="container">
                <a onClick={() => scrollToSection('about-me')}>Sobre Mi</a>
                <a onClick={() => scrollToSection('projects')}>Proyectos</a>
                <a onClick={() => scrollToSection('stack')}>Stack Tecnológico</a>
                <label>
                <input type="checkbox"></input>
                ES/EN
                </label>
                <input type="checkbox"></input>
            </div>
        </nav>
    );
}

export default NavbarHeader;