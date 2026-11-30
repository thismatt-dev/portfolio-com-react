function Menu({ escuro, alternarTema }) {
    function navegar(evento) {
        evento.preventDefault();
        const destino = document.querySelector(evento.currentTarget.getAttribute('href'));

        if (destino) {
            const alturaHeader = document.querySelector('header').offsetHeight;
            const posicao = destino.offsetTop - alturaHeader - 20;
            window.scrollTo({ top: posicao, behavior: 'smooth' });
        }
    }

    return (
        <header>
            <nav id="menu">
                <ul>
                    <li><a href="#detalhes" className="link" onClick={navegar}><i className="fa-solid fa-house"></i></a></li>
                    <li><a href="#skills" className="link" onClick={navegar}><i className="fa-solid fa-brain"></i></a></li>
                    <li><a href="#formacao" className="link" onClick={navegar}><i className="fa-solid fa-graduation-cap"></i></a></li>
                    <li><a href="#projetos" className="link" onClick={navegar}><i className="fa-solid fa-hammer"></i></a></li>
                    <li>
                        <a href="#" className="link" id="botao-tema" onClick={(evento) => {
                            evento.preventDefault();
                            alternarTema();
                        }}>
                            <i className={escuro ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}></i>
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Menu;
