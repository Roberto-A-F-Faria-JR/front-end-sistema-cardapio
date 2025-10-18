import styled from 'styled-components'
import { mesas } from '../data/mesas'
import { itens } from '../data/cardapios'
import { FiTable, FiBookOpen } from 'react-icons/fi'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(240px, 1fr));
  gap: 16px;
`

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
`

const Title = styled.h2`
  margin: 0 0 16px;
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.secondary};
`

const Count = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`

export default function Dashboard() {
  return (
    <div>
      <Title>Visão Geral</Title>
      <Grid>
        <Card>
          <FiTable size={28} />
          <div>
            <div>Mesas cadastradas</div>
            <Count>{mesas.length}</Count>
          </div>
        </Card>
        <Card>
          <FiBookOpen size={28} />
          <div>
            <div>Itens de cardápio</div>
            <Count>{itens.length}</Count>
          </div>
        </Card>
      </Grid>
    </div>
  )
}