import android from '../../imagens/projeto-03-android.jpg';
import links from '../../imagens/projeto-04-links.jpg';
import login from '../../imagens/projeto-05-login.jpg';

function Projeto({ foto, alt, periodo, titulo, resumo, descricao, link }) {
    return (
        <div className="projeto">
            <img src={foto} alt={alt} className="foto" />
            <div className="projeto-info">
                <p className="periodo">{periodo}</p>
                <h3 className="titulo">{titulo}</h3>
                <p>{resumo}</p>
                <details className="descricao">
                    <summary>Ver descrição</summary>
                    <p>{descricao}</p>
                    <p className="link-projeto">Acesse: <a href={link} target="_blank">{titulo}</a></p>
                </details>
            </div>
        </div>
    );
}

function Projetos() {
    return (
        <article id="projetos">
            <h2><i className="fa-solid fa-hammer"></i> Meus Projetos</h2>
            <div id="projeto-container">
                <Projeto
                    foto={android}
                    alt="Projeto 1"
                    periodo="2026"
                    titulo="Projeto Android"
                    resumo="Projeto construído para adotar princípios do html e css."
                    descricao="Projeto utilizando HTML e CSS puro, com o objetivo de criar uma interface que se adaptasse em celulares responsivamente."
                    link="https://thismatt-dev.github.io/projeto-android/"
                />
                <Projeto
                    foto={links}
                    alt="Projeto 2"
                    periodo="2026"
                    titulo="Projeto Links"
                    resumo="Projeto responsivo com links e iframes"
                    descricao="Projeto construído com responsividade, utilizando links com uma interface amigável, aprendendo a usar ícones e iframes."
                    link="https://thismatt-dev.github.io/rede-social/"
                />
                <Projeto
                    foto={login}
                    alt="Projeto 3"
                    periodo="2026"
                    titulo="Projeto Login"
                    resumo="Projeto de login responsivo, usando flexbox"
                    descricao="Projeto feito com flexbox para criar um layout de login responsivo para todas as telas, utilizando somente HTML e CSS com o intuíto de praticar os conceitos aprendidos."
                    link="https://thismatt-dev.github.io/tela-login-basica/"
                />
            </div>
        </article>
    );
}

export default Projetos;
