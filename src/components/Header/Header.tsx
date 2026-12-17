import { useEffect, useState } from 'react'
import { AppBar, Box, Button, Drawer, IconButton, Link, Toolbar } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { company } from '../../config/company'
import './Header.scss'

const links = [
  ['Início', '#inicio'],
  ['Sobre nós', '#sobre'],
  ['Serviços', '#servicos'],
  ['Projetos', '#projetos'],
  ['Contato', '#contato'],
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AppBar position="sticky" elevation={0} className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <Toolbar className="header-inner">
        <Link href="#inicio" aria-label="Página inicial" className="brand-placeholder">
          <span className="brand-mark">{company.name}</span>
        </Link>
        <Box component="nav" className="desktop-nav" aria-label="Navegação principal">
          {links.map(([label, href]) => (
            <Link key={href} href={href} underline="none" className="nav-link">{label}</Link>
          ))}
          <Button href={company.whatsappHref} target="_blank" rel="noreferrer" variant="contained" className="header-cta" startIcon={<WhatsAppIcon />}>
            Solicitar Orçamento
          </Button>
        </Box>
        <IconButton className="menu-button" aria-label="Abrir menu" onClick={() => setOpen(true)}>
          <MenuIcon />
        </IconButton>
      </Toolbar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} className="mobile-drawer">
        <Box className="drawer-content" role="presentation">
          <Box className="drawer-top">
            <span className="brand-mark">{company.name}</span>
            <IconButton aria-label="Fechar menu" onClick={() => setOpen(false)}><CloseIcon /></IconButton>
          </Box>
          {links.map(([label, href]) => (
            <Link key={href} href={href} underline="none" className="drawer-link" onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Button href={company.whatsappHref} target="_blank" rel="noreferrer" variant="contained" startIcon={<WhatsAppIcon />} onClick={() => setOpen(false)}>
            Solicitar Orçamento
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  )
}
