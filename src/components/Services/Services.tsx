import { Button, Box } from '@mui/material'
import ParkOutlinedIcon from '@mui/icons-material/ParkOutlined'
import ConstructionOutlinedIcon from '@mui/icons-material/ConstructionOutlined'
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { ServiceCard } from './ServiceCard'
import sustainableImage from '../../assets/optimized/Sustentavel-card.jpg'
import projectsImage from '../../assets/optimized/Projetos-card.jpg'
import sanitationImage from '../../assets/optimized/Saneamento-card.jpg'
import consultingImage from '../../assets/optimized/Consultoria Tecnica-card.jpg'
import './Services.scss'

const services = [
  { number: '01', title: 'Gestão Ambiental', description: 'Diagnóstico, licenciamento, monitoramento e controle ambiental.', icon: <ParkOutlinedIcon />, image: sustainableImage },
  { number: '02', title: 'Projetos de Engenharia', description: 'Planejamento, desenvolvimento e execução de soluções técnicas.', icon: <ConstructionOutlinedIcon />, image: projectsImage },
  { number: '03', title: 'Saneamento Básico', description: 'Soluções para tratamento, reúso e gestão eficiente da água.', icon: <WaterDropOutlinedIcon />, image: sanitationImage },
  { number: '04', title: 'Consultoria Técnica', description: 'Suporte especializado para adequação e regularização de empreendimentos.', icon: <AssignmentOutlinedIcon />, image: consultingImage },
]

export function Services() {
  return (
    <section id="servicos" className="services-section">
      <div className="container">
        <Box className="services-heading">
          <div><p className="section-kicker">Nossos serviços</p><h2 className="section-title">Soluções completas em engenharia e meio ambiente.</h2></div>
          <Button href="#contato" variant="outlined" endIcon={<ArrowForwardIcon />} className="all-services">Ver todos os serviços</Button>
        </Box>
        <div className="services-grid">
          {services.map((service) => <ServiceCard key={service.number} {...service} />)}
        </div>
      </div>
    </section>
  )
}
