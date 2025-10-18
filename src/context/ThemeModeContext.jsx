import { createContext, useContext } from 'react'

export const ThemeModeContext = createContext({ mode: 'light', toggle: () => {} })
export const useThemeMode = () => useContext(ThemeModeContext)