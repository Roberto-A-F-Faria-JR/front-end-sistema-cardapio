const common = {
  spacing: (factor) => `${0.25 * factor}rem`,
  radii: { sm: '6px', md: '10px', lg: '16px', xl: '24px' },
  shadow: { sm: '0 1px 2px rgba(0,0,0,0.08)', md: '0 6px 20px rgba(0,0,0,0.12)' },
  fonts: {
    body: '"Inter", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    heading: '"Poppins", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    mono: 'Menlo, Consolas, monospace',
  },
}

export const lightTheme = {
  mode: 'light',
  colors: {
    primary: '#2563EB', // blue-600
    secondary: '#0F172A', // slate-900
    background: '#F9FAFB', // gray-50
    surface: '#FFFFFF',
    text: '#111827', // gray-900
    muted: '#6B7280', // gray-600
    success: '#10B981', // emerald-500
    error: '#EF4444', // red-500
    warning: '#F59E0B', // amber-500
    border: '#E5E7EB', // gray-200
  },
  ...common,
}

export const darkTheme = {
  mode: 'dark',
  colors: {
    primary: '#38BDF8', // sky-400
    secondary: '#E5E7EB',
    background: '#0B1220', // custom deep
    surface: '#0F172A', // slate-900
    text: '#E5E7EB', // gray-200
    muted: '#94A3B8', // slate-400
    success: '#22C55E',
    error: '#F87171',
    warning: '#FBBF24',
    border: '#334155', // slate-700
  },
  shadow: { sm: '0 1px 2px rgba(0,0,0,0.35)', md: '0 8px 28px rgba(0,0,0,0.45)' },
  ...common,
}

export default lightTheme