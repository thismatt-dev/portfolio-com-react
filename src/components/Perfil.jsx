import foto from '../../imagens/matheus-perfil.jpeg';

function Perfil() {
    return (
        <section id="ficha">
            <img src={foto} alt="Foto de Matheus Souza" className="foto" />
            <h1>Matheus Souza</h1>
            <p>Formado em Eletrônica e, atualmente cursando o terceiro módulo de Análise e Desenvolvimento de Sistemas. Estou desenvolvendo minhas habilidades em programação visando boas práticas e eficiência, para atuar como desenvolvedor full-stack com códigos limpos e robustos. Envolvido com tecnologia desde pequeno sendo extremamente adepto por essa área.</p>
            <div id="social">
                <a href="https://linkedin.com/in/thismattsouza" target="_blank" rel="nofollow"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="https://github.com/thismatt-dev" target="_blank" rel="nofollow"><i className="fa-brands fa-github"></i></a>
                <a href="https://www.instagram.com/thismattsouza" target="_blank" rel="nofollow"><i className="fa-brands fa-instagram"></i></a>
            </div>
        </section>
    );
}

export default Perfil;
