import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { FiLogIn } from 'react-icons/fi'

const Wrapper = styled.div`
  height: 100%;
  display: grid;
  place-items: center;
  background: ${({ theme }) => theme.colors.background};
`

const Card = styled.div`
  width: 100%;
  max-width: 420px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadow.md};
  padding: 28px;
`

const Title = styled.h1`
  margin: 0 0 6px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.secondary};
`

const Subtitle = styled.p`
  margin: 0 0 18px;
  color: ${({ theme }) => theme.colors.muted};
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
`

const Label = styled.label`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.muted};
`

const Input = styled.input`
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
`

const Button = styled.button`
  margin-top: 8px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: none;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  cursor: pointer;
  &:hover { filter: brightness(0.98); }
`

export default function Login() {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <Wrapper>
      <Card>
        <Title>Restaurante Pro</Title>
        <Subtitle>Faça login para gerenciar mesas e cardápios</Subtitle>
        <form onSubmit={handleLogin}>
          <Field>
            <Label>Usuário ou Email</Label>
            <Input type="text" placeholder="seu@email.com" required />
          </Field>
          <Field>
            <Label>Senha</Label>
            <Input type="password" placeholder="••••••••" required />
          </Field>
          <Button type="submit"><FiLogIn /> Entrar</Button>
        </form>
      </Card>
    </Wrapper>
  )
}