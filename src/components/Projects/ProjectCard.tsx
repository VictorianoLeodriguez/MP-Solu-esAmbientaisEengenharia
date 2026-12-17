import { Box, Typography } from '@mui/material'
import './Projects.scss'

type Props = {
  name: string
  description: string
  category: string
  active: boolean
}

export function ProjectCard({ name, description, category, active }: Props) {
  return (
    <article className={active ? 'project-card is-active' : 'project-card'} aria-current={active ? 'true' : undefined}>
      <Box className="project-image" aria-label={`Espaço reservado para fotografia do projeto ${name}`}>
        <span>Projeto demonstrativo</span>
      </Box>
      <div className="project-info">
        <Typography component="p" className="project-category">{category}</Typography>
        <Typography component="h3">{name}</Typography>
        <Typography>{description}</Typography>
      </div>
    </article>
  )
}
