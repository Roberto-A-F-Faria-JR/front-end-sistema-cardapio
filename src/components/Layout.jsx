import styled from 'styled-components'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { FiHome, FiTable, FiBookOpen, FiLogOut, FiMoon, FiSun } from 'react-icons/fi'
import { useThemeMode } from '../context/ThemeModeContext.jsx'

const Shell = styled.div`
  min-height: 100%;
  display: grid;
  grid-template-columns: 240px 1fr;
  background: ${({ theme }) => theme.colors.background};
`

const Sidebar = styled.aside`
  background: ${({ theme }) => theme.colors.surface};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const Brand = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 12px;
`

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.text};
  &.active {
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }
  &:hover { background: ${({ theme }) => theme.colors.background}; }
`

const Content = styled.main`
  padding: 24px;
`

const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`

const Actions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: none;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  &:hover { filter: brightness(0.98); }
`

export default function Layout() {
  const navigate = useNavigate()
  const { mode, toggle } = useThemeMode()

  return (
    <Shell>
      <Sidebar>
        <Brand>Restaurante Pro</Brand>
        <NavItem to="/dashboard"><FiHome /> Dashboard</NavItem>
        <NavItem to="/mesas"><FiTable /> Mesas</NavItem>
        <NavItem to="/cardapios"><FiBookOpen /> Cardápios</NavItem>
        <div style={{ flex: 1 }} />
        <Button onClick={() => navigate('/login')}>
          <FiLogOut /> Sair
        </Button>
      </Sidebar>
      <Content>
        <TopBar>
          <div />
          <Actions>
            <Button onClick={toggle} aria-label="Alternar tema">
              {mode === 'dark' ? <FiSun /> : <FiMoon />} {mode === 'dark' ? 'Claro' : 'Escuro'}
            </Button>
          </Actions>
        </TopBar>
        <Outlet />
      </Content>
    </Shell>
  )
}