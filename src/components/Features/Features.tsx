import { Box, Typography } from '@mui/material'
import ParkOutlinedIcon from '@mui/icons-material/ParkOutlined'
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined'
import EngineeringOutlinedIcon from '@mui/icons-material/EngineeringOutlined'
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined'
import { motion } from 'motion/react'
import './Features.scss'

const features = [
  { icon: <ParkOutlinedIcon />, title: 'Sustentabilidade', text: 'Projetos desenvolvidos com responsabilidade ambiental.' },
  { icon: <VerifiedUserOutlinedIcon />, title: 'Segurança', text: 'Conformidade técnica e gestão de riscos.' },
  { icon: <EngineeringOutlinedIcon />, title: 'Eficiência Técnica', text: 'Soluções inteligentes e de alto desempenho.' },
  { icon: <HandshakeOutlinedIcon />, title: 'Compromisso', text: 'Qualidade e responsabilidade em todas as etapas.' },
]

export function Features() {
  return (
    <Box component="section" className="features-section" aria-label="Diferenciais">
      <div className="container features-grid">
        {features.map((feature, index) => (
          <motion.article key={feature.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ delay: index * .08 }} className="feature-card">
            <Box className="feature-icon">{feature.icon}</Box>
            <div><Typography component="h3">{feature.title}</Typography><Typography>{feature.text}</Typography></div>
          </motion.article>
        ))}
      </div>
    </Box>
  )
}
