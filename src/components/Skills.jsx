function Skill({ nome, porcentagem, icone }) {
    return (
        <div className="item">
            <div className="info">
                <span className="nome"><i className={icone}></i> {nome}</span>
                <span className="porcent">{porcentagem}%</span>
            </div>
            <div className="barra">
                <div className="progresso" style={{ width: porcentagem + '%' }}></div>
            </div>
        </div>
    );
}

function Skills() {
    return (
        <article id="skills">
            <h2><i className="fa-solid fa-brain"></i> Minhas Skills</h2>
            <div id="skill-container">
                <Skill nome="HTML5" porcentagem={70} icone="fa-solid fa-code" />
                <Skill nome="CSS3" porcentagem={60} icone="fa-solid fa-code" />
                <Skill nome="JavaScript" porcentagem={10} icone="fa-solid fa-code" />
                <Skill nome="Python" porcentagem={40} icone="fa-solid fa-code" />
                <Skill nome="Comunicação" porcentagem={80} icone="fa-regular fa-comment" />
                <Skill nome="Trabalho em Equipe" porcentagem={95} icone="fa-solid fa-people-carry-box" />
                <Skill nome="Aprendizado Contínuo" porcentagem={100} icone="fa-solid fa-book-open" />
                <Skill nome="Inteligência Emocional" porcentagem={100} icone="fa-solid fa-hand-holding-heart" />
            </div>
        </article>
    );
}

export default Skills;
