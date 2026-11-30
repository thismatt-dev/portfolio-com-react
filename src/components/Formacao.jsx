function Curso({ periodo, instituicao, titulacao }) {
    return (
        <div className="curso">
            <p className="periodo">{periodo}</p>
            <h3 className="instituicao">{instituicao}</h3>
            <p className="titulacao">{titulacao}</p>
        </div>
    );
}

function Formacao() {
    return (
        <article id="formacao">
            <h2><i className="fa-solid fa-graduation-cap"></i> Minha Formação</h2>
            <div id="formacao-container">
                <Curso periodo="2020 - 2023" instituicao="E.E. Alzira Valle Rolemberg" titulacao="Ensino Médio" />
                <Curso periodo="2022 - 2023" instituicao="Etec Philadelpho Gouvêa Netto" titulacao="Eletrônica" />
                <Curso periodo="2025 - 2027 (Cursando)" instituicao="Unilago - União das Faculdades dos Grandes Lagos" titulacao="Análise e Desenvolvimento de Sistemas" />
            </div>
        </article>
    );
}

export default Formacao;
