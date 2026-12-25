const projectsList = [
    {
        title: 'Meu Portfólio',
        slug: 'meu-portfolio',
        status: 'Em Andamento',
        description: 'O portfólio que você está vendo :D',
        links: {
            site: 'https://salanmato.vercel.app/',
            github: 'https://github.com/salanmato/salanmato-portfolio'
        },
        tags: ["React", 'JavaScript', 'HTML', 'CSS']
    },
    {
        title: 'Daily Agenda',
        slug: 'obsidian-daily-agenda',
        status: 'Concluído',
        description: 'Plugin para Obsidian que transforma as notas diárias em agenda.\nMostra calendário mensal, lista do dia e próximos eventos, com eventos recorrentes e lembretes. Tudo continua salvo como Markdown nas suas notas.',
        links: {
            site: 'https://community.obsidian.md/plugins/daily-agenda',
            github: 'https://github.com/salanmato/obsidian-daily-agenda'
        },
        tags: ['JavaScript', 'CSS', 'Obsidian']
    },
    {
        title: 'App de Rabisco',
        slug: 'app-de-rabisco',
        status: 'Em Andamento',
        description: 'App de desenho com canvas infinito que roda direto no navegador.\nTem pincéis com pressão para mesa digitalizadora, camadas, seleção em laço e exportação em PNG e JPG.',
        links: {
            site: 'https://app-de-rabisco.vercel.app/',
            github: 'https://github.com/salanmato/app-de-rabisco'
        },
        tags: ['JavaScript', 'HTML', 'CSS', 'UI']
    },
    {
        title: 'ranDungeon Web',
        slug: 'randungeon-web',
        status: 'Em Andamento',
        description: 'Roguelike de turnos para o navegador, remake do meu jogo de terminal feito na formação de backend da iTalents.\nVocê disputa uma vaga na DGClean, a empresa que limpa Dungeons, e precisa sobreviver a uma semana de Dungeons geradas aleatoriamente.',
        links: {
            github: 'https://github.com/salanmato/randungeon-web'
        },
        tags: ['JavaScript', 'HTML', 'CSS', 'Node.js']
    },
    {
        title: 'Ice Block para VS Code',
        slug: 'vscode-ice-block',
        status: 'Concluído',
        description: 'Tema neo-brutalista para VS Code, Cursor, Windsurf e Antigravity, nas versões clara e escura.\nAdaptação do meu tema para Obsidian.',
        links: {
            site: 'https://open-vsx.org/extension/salanmato/ice-block-theme',
            github: 'https://github.com/salanmato/vscode-ice-block'
        },
        tags: ['JavaScript', 'VS Code', 'UI']
    },
    {
        title: 'FASTFUT 26/27',
        slug: 'fastfut',
        status: 'Em Andamento',
        description: 'Simulador tático e gerencial de futebol com 33 ligas e 554 clubes.\nVocê monta a tática, faz substituições e acompanha as partidas ao vivo em um campinho 2D.',
        links: {
            site: 'https://football-manager-flax-zeta.vercel.app/',
            github: 'https://github.com/salanmato/fastfut'
        },
        tags: ['React', 'TypeScript', 'Vite', 'CSS', 'Python', 'SQLite']
    },
    {
        title: 'Ice Block para Obsidian',
        slug: 'obsidian-ice-block',
        status: 'Concluído',
        description: 'Tema neo-brutalista para Obsidian, com cantos retos, alto contraste e links internos em destaque verde-limão. Tem modo claro e escuro.',
        links: {
            site: 'https://community.obsidian.md/themes/ice-block',
            github: 'https://github.com/salanmato/obsidian-ice-block'
        },
        tags: ['CSS', 'Obsidian', 'UI']
    },
    {
        title: 'Beyblade X Tracker',
        slug: 'beyblade-x-data',
        status: 'Concluído',
        description: 'Aplicativo para registrar suas partidas de Beyblade X e acompanhar vitórias, derrotas e taxa de vitória.\nOs dados ficam salvos no próprio navegador.',
        links: {
            site: 'https://beyblade-x-data.vercel.app/',
            github: 'https://github.com/salanmato/beyblade-x-data'
        },
        tags: ['React', 'JavaScript', 'Vite', 'CSS']
    },
    {
        title: 'Local Finances',
        slug: 'local-finances',
        status: 'Concluído',
        description: 'Controle de finanças pessoais que roda no seu computador.\nRegistra receitas, despesas, investimentos, dívidas e contas do mês, com atualização de preços pela API da Brapi.',
        links: {
            github: 'https://github.com/salanmato/local-finances'
        },
        tags: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express.js', 'SQLite']
    },
    {
        title: 'SyncTune',
        slug: 'playlist-porter',
        status: 'Concluído',
        description: 'Script de terminal que transfere playlists entre YouTube e Spotify, nos dois sentidos.',
        links: {
            github: 'https://github.com/salanmato/playlist-porter'
        },
        tags: ['Python', 'Spotify API', 'YouTube API']
    },
    {
        title: 'Visual Project Generator',
        slug: 'visual-project-generator',
        status: 'Completo',
        description: 'Te ajuda com ideias bases para diversas áreas visuais (vídeo, design, desenho, etc).',
        links: {
            site: 'https://visual-project-generator.vercel.app/',
            github: 'https://github.com/salanmato/project-generator'
        },
        tags: ['JavaScript', 'HTML', 'CSS']
    },
    {
        title: '5movies',
        slug: '5movies',
        status: 'Concluído',
        image: '5movies',
        description: 'Aplicativo que te ajuda a escolher um filme.\nVocê escolhe um  ator/diretor/produtor ou filme, e ele te retorna 5 filmes relacionados a sua busca.',
        links: {
            site: 'https://5movies.vercel.app/',
            github: 'https://github.com/salanmato/5movies'
        },
        tags: ['React.JS', 'JavaScript', 'HTML', 'CSS', 'UI']
    },
    {
        title: 'researchbc',
        slug: 'researchbc',
        status: 'Concluído',
        image: 'researchbc',
        description: 'Aplicativo desenvolvido como trabalho para a disciplina Data Center.\n A proposta era criar algo que alimentasse e consumisse um banco de dados no servidor.\n Utilizamos JavaScript, HTML e CSS para construir uma página contendo um formulário, um gráfico para visualização rápida das respostas e uma tabela com todas as respostas. Para comunicação com o banco de dados MySQL, no BackEnd usamos Node.js + Express. E no FrontEnd, utilizamos JavaScript, HTML e CSS',
        links: {
            github: 'https://github.com/salanmato/researchbc'
        },
        tags: ['JavaScript', 'HTML', 'CSS', 'UI', 'MySQL', 'Node.js', 'Express.js']
    }
]

const projectsDiv = document.getElementById('projects-list')

document.addEventListener('DOMContentLoaded', (event) => {
    console.log(1)
    projectsList.map(project => {
        let projectDiv = document.createElement('div')
        projectDiv.classList.add('project-div')

        let projectTitle = document.createElement('h3')
        projectTitle.innerText = project.title

        projectDiv.appendChild(projectTitle)

        let projectStatus = document.createElement('p')
        projectStatus.classList.add('project-status')
        projectStatus.innerText = project.status

        projectDiv.appendChild(projectStatus)

        let projectDescription = document.createElement('p')
        projectDescription.classList.add('project-description')
        projectDescription.innerText = project.description

        projectDiv.appendChild(projectDescription)

        if(project.links.github){
            let projectGithub = document.createElement('a')
            projectGithub.classList.add('project-links')
            projectGithub.innerText = project.links.github
            projectGithub.href = project.links.github

            projectDiv.appendChild(projectGithub)
        }

        if(project.links.site){
            let projectSite = document.createElement('a')
            projectSite.classList.add('project-links')
            projectSite.innerText = project.links.site
            projectSite.href = project.links.site

            projectDiv.appendChild(projectSite)
        }

        projectsDiv.appendChild(projectDiv)

    })
})




