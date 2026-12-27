// Ordem da lista = ordem na página.
// O primeiro projeto é o destaque. Projetos com "image" viram cartões; os demais entram na lista abaixo deles.
const projectsList = [
    {
        title: 'FASTFUT 26/27',
        status: 'Em Andamento',
        description: 'Estava tentando criar minha versão do Brassfoot.',
        image: { file: 'fastfut.jpg', alt: 'Tela inicial do FASTFUT 26/27', width: 1280, height: 800 },
        links: [
            { text: 'Jogar', url: 'https://football-manager-flax-zeta.vercel.app/' },
            { text: 'GitHub', url: 'https://github.com/salanmato/fastfut' }
        ]
    },
    {
        title: 'Ice Block para Obsidian',
        status: 'Concluído',
        description: 'Fiz um tema para o Obsidian (uso e gosto muito). Quis fazer algo mais blocadinho e frio, tem versão escura também.',
        image: { file: 'ice-block.png', alt: 'Tema Ice Block aplicado no Obsidian', width: 1920, height: 1080 },
        links: [
            { text: 'Ver o tema', url: 'https://community.obsidian.md/themes/ice-block' },
            { text: 'GitHub', url: 'https://github.com/salanmato/obsidian-ice-block' }
        ]
    },
    {
        title: 'App de Rabisco',
        status: 'Em Andamento',
        description: 'Aplicativo simples de desenho vibecodado. Lida bem com sensibilidade de caneta/tela, tem muita coisa a implementar, não tá legal pra mobile ainda.',
        image: { file: 'rabisco.jpg', alt: 'Tela do App de Rabisco', width: 1280, height: 800 },
        links: [
            { text: 'Desenhar', url: 'https://app-de-rabisco.vercel.app/' },
            { text: 'GitHub', url: 'https://github.com/salanmato/app-de-rabisco' }
        ]
    },
    {
        title: 'Beyblade X Tracker',
        status: 'Concluído',
        description: 'Aplicativo para registrar suas partidas de Beyblade X e acompanhar vitórias, derrotas e taxa de vitória. Os dados ficam salvos no próprio navegador.',
        image: { file: 'beyblade.jpg', alt: 'Tela do Beyblade X Tracker', width: 1280, height: 800 },
        links: [
            { text: 'Abrir', url: 'https://beyblade-x-data.vercel.app/' },
            { text: 'GitHub', url: 'https://github.com/salanmato/beyblade-x-data' }
        ]
    },
    {
        title: 'Visual Project Generator',
        status: 'Completo',
        description: 'Randomiza ideias para projetos criativos. Um dia mexo nele pra filtrar melhor.',
        image: { file: 'visual-project-generator.jpg', alt: 'Tela do Visual Project Generator', width: 1280, height: 800 },
        links: [
            { text: 'Abrir', url: 'https://visual-project-generator.vercel.app/' },
            { text: 'GitHub', url: 'https://github.com/salanmato/project-generator' }
        ]
    },
    {
        title: '5movies',
        status: 'Concluído',
        description: 'Você escolhe um ator/diretor/produtor ou filme, e ele te retorna 5 filmes relacionados a sua busca.',
        image: { file: '5movies.jpg', alt: 'Tela do 5movies', width: 1280, height: 800 },
        links: [
            { text: 'Abrir', url: 'https://5movies.vercel.app/' },
            { text: 'GitHub', url: 'https://github.com/salanmato/5movies' }
        ]
    },
    {
        title: 'Daily Agenda',
        status: 'Concluído',
        description: 'Queria transformar meu Obsidian em um calendário. Tu consegue adicionar notas e eventos, recorrentes ou unitários. É bem massa.',
        links: [
            { text: 'Ver o plugin', url: 'https://community.obsidian.md/plugins/daily-agenda' },
            { text: 'GitHub', url: 'https://github.com/salanmato/obsidian-daily-agenda' }
        ]
    },
    {
        title: 'ranDungeon Web',
        status: 'Em Andamento',
        description: 'Roguelike de turnos para o navegador. Você disputa uma vaga na DGClean, a empresa que limpa Dungeons, e precisa sobreviver a uma semana de Dungeons geradas aleatoriamente.',
        links: [
            { text: 'GitHub', url: 'https://github.com/salanmato/randungeon-web' }
        ]
    },
    {
        title: 'Ice Block para VS Code',
        status: 'Concluído',
        description: 'Reproduzi o Ice Block para o VSCode/Antigravity e outras IDE\'s.',
        links: [
            { text: 'Ver o tema', url: 'https://open-vsx.org/extension/salanmato/ice-block-theme' },
            { text: 'GitHub', url: 'https://github.com/salanmato/vscode-ice-block' }
        ]
    },
    {
        title: 'researchbc',
        status: 'Concluído',
        description: 'Foi um trabalho para faculdade. Aqui o projeto era salvar informação no banco de dados em uma pasta em um computador na rede (simulando servidor).',
        links: [
            { text: 'GitHub', url: 'https://github.com/salanmato/researchbc' }
        ]
    }
]
