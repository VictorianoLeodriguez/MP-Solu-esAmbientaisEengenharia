import { IconButton } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { company } from '../../config/company'
import './FloatingWhatsApp.scss'

export function FloatingWhatsApp() {
  return (
    <IconButton
      component="a"
      href={company.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com a MP pelo WhatsApp"
      className="floating-whatsapp"
    >
      <WhatsAppIcon />
    </IconButton>
  )
}
