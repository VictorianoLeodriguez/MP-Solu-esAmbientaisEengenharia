import { Box, Typography } from '@mui/material'
import './Projects.scss'

type Props = {
  name: string
  description: string
  category: string
  active: boolean
  image: string
}

export function ProjectCard({ name, description, category, active, image }: Props) {
  return (
    <article className={active ? 'project-card is-active' : 'project-card'} aria-current={active ? 'true' : undefined}>
      <Box className="project-image">
        <img src={image} alt={`${category} — ${name}`} loading="lazy" decoding="async" />
      </Box>
      <div className="project-info">
        <Typography component="p" className="project-category">{category}</Typography>
        <Typography component="h3">{name}</Typography>
        <Typography>{description}</Typography>
      </div>
    </article>
  )
}
