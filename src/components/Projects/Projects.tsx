import { useEffect, useState } from 'react'
import { IconButton } from '@mui/material'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import { ProjectCard } from './ProjectCard'
import sanitationImage from '../../assets/optimized/Saneamento-card.jpg'
import sustainableImage from '../../assets/optimized/Sustentavel-card.jpg'
import projectsImage from '../../assets/optimized/Projetos-card.jpg'
import './Projects.scss'

const projects = [
  { name: 'Projeto Demonstrativo 01', description: 'Conteúdo provisório para uma futura apresentação de obra ou estudo técnico.', category: 'Saneamento básico', image: sanitationImage },
  { name: 'Projeto Demonstrativo 02', description: 'Modelo provisório para registro de projeto ambiental ou de engenharia.', category: 'Gestão ambiental', image: sustainableImage },
  { name: 'Projeto Demonstrativo 03', description: 'Conteúdo provisório para apresentação futura de infraestrutura.', category: 'Infraestrutura', image: projectsImage },
]

export function Projects() {
  const [active, setActive] = useState(0)

  const move = (direction: number) => setActive((current) => (current + direction + projects.length) % projects.length)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <section id="projetos" className="projects-section" aria-roledescription="carousel">
      <div className="container">
        <div className="projects-heading">
          <div><p className="section-kicker">Projetos realizados</p><h2 className="section-title">Conheça alguns dos nossos trabalhos.</h2></div>
          <div className="project-arrows">
            <IconButton aria-label="Projeto anterior" onClick={() => move(-1)}><ArrowBackIosNewIcon /></IconButton>
            <IconButton aria-label="Próximo projeto" onClick={() => move(1)}><ArrowForwardIosIcon /></IconButton>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectCard key={project.name} {...project} active={index === active} />)}
        </div>
        <div className="project-dots" role="tablist" aria-label="Selecionar projeto">
          {projects.map((project, index) => (
            <button key={project.name} type="button" role="tab" aria-label={`Mostrar ${project.name}`} aria-selected={index === active} className={index === active ? 'active' : ''} onClick={() => setActive(index)} />
          ))}
        </div>
      </div>
    </section>
  )
}
