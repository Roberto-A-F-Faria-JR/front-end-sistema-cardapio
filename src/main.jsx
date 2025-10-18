import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import App from './App.jsx'
import GlobalStyle from './styles/GlobalStyle.js'
import { lightTheme, darkTheme } from './theme.js'
import { ThemeModeContext } from './context/ThemeModeContext.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RootApp />
  </React.StrictMode>
)

function RootApp() {
  const [mode, setMode] = useState(() => localStorage.getItem('themeMode') || 'light')

  useEffect(() => {
    localStorage.setItem('themeMode', mode)
  }, [mode])

  const theme = useMemo(() => (mode === 'dark' ? darkTheme : lightTheme), [mode])
  const toggle = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeModeContext.Provider value={{ mode, toggle }}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </ThemeModeContext.Provider>
  )
}
