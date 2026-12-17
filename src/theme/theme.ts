import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: { main: '#075579', dark: '#062B43', light: '#13A4CC' },
    secondary: { main: '#3B9C8A' },
    background: { default: '#FFFFFF', paper: '#F4F7F9' },
    text: { primary: '#062B43', secondary: '#647481' },
  },
  typography: {
    fontFamily: '"Inter", Arial, sans-serif',
    h1: { fontFamily: '"Montserrat", Arial, sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Montserrat", Arial, sans-serif', fontWeight: 800 },
    h3: { fontFamily: '"Montserrat", Arial, sans-serif', fontWeight: 800 },
    h4: { fontFamily: '"Montserrat", Arial, sans-serif', fontWeight: 800 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, padding: '12px 22px' },
      },
    },
  },
})
