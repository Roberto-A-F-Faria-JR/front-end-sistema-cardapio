import styled, { keyframes } from 'styled-components'
import { useEffect, useState } from 'react'
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`

const ToastWrap = styled.div`
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 2000;
`

const ToastBox = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  animation: ${slideUp} 180ms ease-out;
`

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px; height: 24px;
  border-radius: 999px;
  background: ${({ $type, theme }) => $type === 'success' ? theme.colors.success : theme.colors.error};
  color: white;
`

export default function Toast({ message, type = 'success', duration = 1800, onHide }) {
  const [visible, setVisible] = useState(Boolean(message))

  useEffect(() => {
    setVisible(Boolean(message))
    if (!message) return
    const id = setTimeout(() => {
      setVisible(false)
      onHide && onHide()
    }, duration)
    return () => clearTimeout(id)
  }, [message, duration, onHide])

  if (!visible) return null
  return (
    <ToastWrap role="status" aria-live="polite" aria-label={type === 'success' ? 'Sucesso' : 'Erro'}>
      <ToastBox>
        <Badge $type={type} aria-hidden>
          {type === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
        </Badge>
        <span>{message}</span>
      </ToastBox>
    </ToastWrap>
  )
}