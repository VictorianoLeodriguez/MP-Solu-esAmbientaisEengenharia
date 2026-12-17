import { Button, Typography } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined'
import { company } from '../../config/company'
import './ContactBanner.scss'

export function ContactBanner() {
  return (
    <section id="contato" className="contact-banner">
      <div className="container contact-inner">
        <div className="contact-icon"><HeadsetMicOutlinedIcon /></div>
        <div className="contact-copy">
          <Typography component="h2">Vamos conversar sobre o seu projeto?</Typography>
          <Typography>Nossa equipe está pronta para entender sua necessidade e apresentar a melhor solução.</Typography>
        </div>
        <Button href={company.whatsappHref} target="_blank" rel="noreferrer" variant="contained" className="contact-button" startIcon={<WhatsAppIcon />}>
          Falar no WhatsApp
        </Button>
      </div>
    </section>
  )
}
