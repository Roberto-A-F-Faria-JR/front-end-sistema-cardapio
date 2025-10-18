import styled from 'styled-components'
import { FiX } from 'react-icons/fi'

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.35);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 1000;
`

const Box = styled.div`
  width: 100%;
  max-width: 520px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadow.md};
  overflow: hidden;
`

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Title = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
`

const Close = styled.button`
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.muted};
  cursor: pointer;
`

const Body = styled.div`
  padding: 16px;
`

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

const Btn = styled.button`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: none;
  cursor: pointer;
  background: ${({ $variant, theme }) => $variant === 'primary' ? theme.colors.primary : theme.colors.background};
  color: ${({ $variant }) => $variant === 'primary' ? 'white' : 'inherit'};
`

export default function Modal({ isOpen, onClose, title, children, actions }) {
  if (!isOpen) return null
  return (
    <Overlay onClick={onClose}>
      <Box onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title>{title}</Title>
          <Close onClick={onClose}><FiX size={20} /></Close>
        </Header>
        <Body>{children}</Body>
        {actions && (
          <Actions>
            {actions.map((a, i) => (
              <Btn key={i} onClick={a.onClick} $variant={a.variant}>{a.label}</Btn>
            ))}
          </Actions>
        )}
      </Box>
    </Overlay>
  )
}