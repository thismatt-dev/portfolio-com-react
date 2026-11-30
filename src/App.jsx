import { useState, useEffect } from 'react';
import Menu from './components/Menu.jsx';
import Perfil from './components/Perfil.jsx';
import Musica from './components/Musica.jsx';
import Skills from './components/Skills.jsx';
import Formacao from './components/Formacao.jsx';
import Projetos from './components/Projetos.jsx';

function App() {
    const [escuro, setEscuro] = useState(localStorage.getItem('tema') === 'escuro');

    useEffect(() => {
        document.body.classList.toggle('escuro', escuro);
        localStorage.setItem('tema', escuro ? 'escuro' : 'claro');
    }, [escuro]);

    function alternarTema() {
        setEscuro(!escuro);
    }

    return (
        <>
            <Menu escuro={escuro} alternarTema={alternarTema} />
            <main>
                <Perfil />
                <section id="detalhes">
                    <Musica />
                    <Skills />
                    <Formacao />
                    <Projetos />
                </section>
            </main>
            <footer>
                <p>Portfólio desenvolvido por <a href="https://github.com/thismatt-dev" target="_blank">Matheus Souza</a> em 2026</p>
            </footer>
        </>
    );
}

export default App;
