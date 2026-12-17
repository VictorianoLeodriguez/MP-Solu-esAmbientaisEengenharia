import { Box, Button, Typography } from '@mui/material'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import { motion } from 'motion/react'

type Props = {
  number: string
  title: string
  description: string
  icon: React.ReactNode
}

export function ServiceCard({ number, title, description, icon }: Props) {
  return (
    <motion.article whileHover={{ y: -8 }} transition={{ duration: .22 }} className="service-card">
      <Box className="service-image" aria-label={`Espaço reservado para imagem de ${title}`}>
        <Box className="service-number">{number}</Box>
      </Box>
      <Box className="service-content">
        <Box className="service-icon">{icon}</Box>
        <Typography component="h3">{title}</Typography>
        <Typography>{description}</Typography>
        <Button href="#contato" aria-label={`Saiba mais sobre ${title}`} endIcon={<ArrowOutwardIcon />} className="service-link">
          Saiba mais
        </Button>
      </Box>
    </motion.article>
  )
}
