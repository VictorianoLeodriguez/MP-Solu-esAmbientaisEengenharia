import { Button, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import GpsFixedOutlinedIcon from '@mui/icons-material/GpsFixedOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined'
import { motion } from 'motion/react'
import './About.scss'

const values = [
  'Ética e transparência',
  'Compromisso com a sociedade',
  'Responsabilidade ambiental',
  'Excelência e qualidade',
  'Valorização das pessoas',
  'Desenvolvimento sustentável',
]

export function About() {
  return (
    <section id="sobre" className="about-section" aria-label="Sobre a empresa">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: .2 }}
        className="about-banner"
      >
        <div className="about-banner-decoration" aria-hidden="true" />
        <div className="container about-banner-grid">
          <div className="about-banner-copy">
            <p className="about-kicker">Sobre a empresa</p>
            <Typography component="h1" className="about-title">
              MP SOLUÇÕES AMBIENTAIS E<br />ENGENHARIA
            </Typography>
            <p className="about-subtitle">Identidade Institucional</p>
            <p className="about-lead">
              Compromisso com o desenvolvimento sustentável,<br />
              aliando engenharia, inovação e preservação ambiental.
            </p>
            <Button
              variant="contained"
              href="#filosofia"
              endIcon={<ArrowForwardIcon />}
              className="about-banner-button"
            >
              Conheça nossa história
            </Button>
          </div>
          <div className="about-image-placeholder" aria-label="Espaço reservado para fotografia institucional">
            <ImageOutlinedIcon aria-hidden="true" />
          </div>
        </div>
      </motion.div>

      <div className="container about-content">
        <div className="about-cards">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .35 }}
            className="about-card"
          >
            <div className="about-card-heading">
              <span className="about-card-icon"><GpsFixedOutlinedIcon /></span>
              <Typography component="h2">Missão</Typography>
            </div>
            <p>
              Oferecer soluções ambientais e de engenharia com qualidade,
              responsabilidade e eficiência, contribuindo para o desenvolvimento
              sustentável, a preservação do meio ambiente e a melhoria da qualidade
              de vida da sociedade.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .35 }}
            transition={{ delay: .08 }}
            className="about-card"
          >
            <div className="about-card-heading">
              <span className="about-card-icon"><VisibilityOutlinedIcon /></span>
              <Typography component="h2">Visão</Typography>
            </div>
            <p>
              Ser uma empresa reconhecida pela excelência, criatividade e compromisso
              com a sociedade, tornando-se referência na prestação de serviços ambientais
              e de engenharia, com crescimento sustentável e geração de oportunidades.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .35 }}
            transition={{ delay: .16 }}
            className="about-card values-card"
          >
            <div className="about-card-heading">
              <span className="about-card-icon"><DiamondOutlinedIcon /></span>
              <Typography component="h2">Valores</Typography>
            </div>
            <ul>
              {values.map((value) => (
                <li key={value}>
                  <CheckCircleIcon />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>

        <motion.div
          id="filosofia"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .35 }}
          className="about-philosophy"
        >
          <div className="philosophy-copy">
            <p className="philosophy-kicker"><span />Nossa filosofia empresarial</p>
            <Typography component="h2">
              Acreditamos que uma empresa deve existir para gerar valor à sociedade e às pessoas.
            </Typography>
            <p>
              O resultado financeiro é consequência de um trabalho bem executado,
              de relações construídas com confiança e de oportunidades compartilhadas
              com aqueles que caminham ao nosso lado.
            </p>
            <strong>Na MP, crescer significa construir, transformar e contribuir.</strong>
          </div>
          <div className="philosophy-decoration" aria-hidden="true">
            <span className="leaf leaf-one" />
            <span className="leaf leaf-two" />
            <span className="leaf leaf-three" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
