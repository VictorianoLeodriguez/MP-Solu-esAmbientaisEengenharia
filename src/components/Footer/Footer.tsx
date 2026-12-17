import { Box, Link, Typography } from '@mui/material'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import { company } from '../../config/company'
import './Footer.scss'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <Box className="footer-brand">
          <Link href="#inicio" className="footer-logo" underline="none" aria-label="Página inicial"><span>{company.name}</span></Link>
          <Typography>{company.description}</Typography>
        </Box>
        <Box className="footer-contact">
          <Typography component="h3">Contato</Typography>
          <div className="footer-contact-list">
            <p><LocationOnOutlinedIcon /><span>{company.address}</span></p>
            <p><PhoneOutlinedIcon /><Link href={company.phoneHref}>{company.phoneLabel}</Link></p>
            <p><EmailOutlinedIcon /><Link href={`mailto:${company.email}`}>{company.email}</Link></p>
          </div>
        </Box>
        <Box className="footer-social">
          <Typography component="h3">Redes sociais</Typography>
          <div>
            <Link href={company.social.instagram} aria-label="Instagram"><InstagramIcon /></Link>
            <Link href={company.social.linkedin} aria-label="LinkedIn"><LinkedInIcon /></Link>
          </div>
        </Box>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {company.fullName}. Todos os direitos reservados.</span>
        <span>Site institucional provisório</span>
      </div>
    </footer>
  )
}
