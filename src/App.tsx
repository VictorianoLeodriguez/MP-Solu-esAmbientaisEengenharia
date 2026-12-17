import { CssBaseline, ThemeProvider } from '@mui/material'
import { theme } from './theme/theme'
import { Home } from './pages/Home/Home'
import './styles/global.scss'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Home />
    </ThemeProvider>
  )
}

export default App
