function NavbarHeader(){
    return(
        <nav>
            <div className="container">
                <a>Sobre Mi</a>
                <a>Proyectos</a>
                <a>Formacion</a>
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