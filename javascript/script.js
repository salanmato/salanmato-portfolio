function el(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text) node.textContent = text
    return node
}

// No celular o texto fica recolhido e o botão abre e fecha; no computador ele está sempre visível (ver css/styles.css).
let textCount = 0
function addDropdown(item, header, text, name) {
    text.id = `texto-${++textCount}`
    text.classList.add('dropdown-text')
    header.classList.add('dropdown-header')

    const button = el('button', 'dropdown-button')
    button.type = 'button'
    button.setAttribute('aria-label', `Detalhes de ${name}`)
    button.setAttribute('aria-expanded', 'false')
    button.setAttribute('aria-controls', text.id)
    button.innerHTML = '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="4"><path d="M4 9l10 10L24 9"/></svg>'
    button.addEventListener('click', () => {
        const open = item.classList.toggle('open')
        button.setAttribute('aria-expanded', String(open))
    })
    header.appendChild(button)
}

function createProject(project, tag, className) {
    const item = el(tag, className)

    if (project.image) {
        const image = el('img', 'project-image')
        image.src = `/assets/images/projects/${project.image.file}`
        image.alt = project.image.alt
        image.width = project.image.width
        image.height = project.image.height
        image.loading = 'lazy'
        item.appendChild(image)
    }

    const info = el('div', 'project-info')
    const header = el('div')
    const heading = el('div')
    heading.append(el('h3', '', project.title), el('p', 'project-status', project.status))
    header.appendChild(heading)

    const text = el('p', 'project-description', project.description)

    const links = el('div', 'links')
    project.links.forEach(({ text: label, url }) => {
        const link = el('a', '', label)
        link.href = url
        link.setAttribute('aria-label', `${label}: ${project.title}`)
        links.appendChild(link)
    })

    addDropdown(item, header, text, project.title)
    info.append(header, text, links)
    item.appendChild(info)
    return item
}

function createExperience(experience) {
    const item = el('li', 'experience-item')

    const header = el('div')
    const heading = el('div')
    const company = el('p', 'experience-company')
    company.append(experience.empresa, el('br'), experience.local)
    heading.append(el('h3', '', experience.cargo), company, el('p', 'experience-period', experience.tempo))
    header.appendChild(heading)

    const text = el('div', 'experience-text')
    const list = el('ul')
    experience.atividades.forEach(({ titulo, texto }) => {
        const activity = el('li')
        activity.append(el('strong', '', `${titulo}:`), ` ${texto}`)
        list.appendChild(activity)
    })
    text.append(el('p', '', experience.resumo), list)

    addDropdown(item, header, text, experience.cargo)
    item.append(header, text)
    return item
}

const [featured, ...otherProjects] = projectsList
const withImage = otherProjects.filter((project) => project.image)
const withoutImage = otherProjects.filter((project) => !project.image)

document.getElementById('featured-project').appendChild(createProject(featured, 'article', 'featured'))
document.getElementById('project-cards').append(...withImage.map((project) => createProject(project, 'article', 'card')))
document.getElementById('project-rows').append(...withoutImage.map((project) => createProject(project, 'li', 'row')))
document.getElementById('experience-list').append(...experiencesList.map(createExperience))

// As seções crescem depois que as listas são montadas, então reposiciona quem chegou por um link como /#experience.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
