# Portfólio Matheus Souza

Portfólio pessoal adaptado para React e Vite, mantendo o HTML visual, o CSS e as imagens do projeto original.

## Como executar

Abra a pasta que contém `package.json` no VS Code. Com Node.js 22 instalado, execute:

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal. Para verificar a compilação:

```bash
npm run build
```

## Organização

- `src/App.jsx`: organiza a página e controla o tema.
- `src/components/Menu.jsx`: navegação e botão de tema.
- `src/components/Perfil.jsx`: apresentação e redes sociais.
- `src/components/Musica.jsx`: música favorita.
- `src/components/Skills.jsx`: habilidades, com componente Skill reutilizável.
- `src/components/Formacao.jsx`: formação, com componente Curso reutilizável.
- `src/components/Projetos.jsx`: projetos, com componente Projeto reutilizável.
- `estilos/style.css`: CSS original, sem alterações.
- `imagens/`: imagens originais.

## Conceitos de React

Os componentes Skill, Curso e Projeto recebem informações por props. O useState guarda se o tema está escuro. Ao clicar no botão do menu, setEscuro altera o estado. O useEffect sincroniza a classe do body e o localStorage, mantendo o tema escolhido ao recarregar a página.