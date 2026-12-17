import { Button, Stack, Typography } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { motion } from 'motion/react'
import { company } from '../../config/company'
import projectsImage from '../../assets/optimized/Projetos-hero.jpg'
import './Hero.scss'

export function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <div className="container hero-grid">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="hero-copy">
          <Typography component="p" className="hero-kicker">Engenharia e meio ambiente</Typography>
          <Typography component="h1" className="hero-title">
            Engenharia que transforma.<br />
            <span>Soluções que constroem</span> o futuro.
          </Typography>
          <Typography className="hero-description">
            Saneamento básico, infraestrutura e soluções ambientais para um desenvolvimento sustentável.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} className="hero-actions">
            <Button href={company.whatsappHref} target="_blank" rel="noreferrer" variant="contained" className="hero-primary" startIcon={<WhatsAppIcon />}>
              Solicitar Orçamento
            </Button>
            <Button href="#servicos" variant="outlined" className="hero-secondary" endIcon={<ArrowForwardIcon />}>
              Conheça nossos serviços
            </Button>
          </Stack>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .12 }} className="hero-image-placeholder">
          <img src={projectsImage} alt="Estruturas metálicas de uma obra de engenharia" fetchPriority="high" />
        </motion.div>
      </div>
    </section>
  )
}
