import styled from 'styled-components'
import { useState } from 'react'
import { mesas as initialMesas } from '../data/mesas'
import Modal from '../components/Modal'
import { useNavigate } from 'react-router-dom'
import { FiPlus, FiEdit, FiTrash, FiSettings } from 'react-icons/fi'

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`

const Title = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.secondary};
`

const AddBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: none;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  cursor: pointer;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
`

const Th = styled.th`
  text-align: left;
  padding: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
`

const Td = styled.td`
  padding: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Actions = styled.td`
  display: flex;
  gap: 8px;
  align-items: center;
`

const IconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border: none;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.background};
  cursor: pointer;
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
`

export default function Mesas() {
  const [mesas, setMesas] = useState(initialMesas)
  const [isOpen, setOpen] = useState(false)
  const [editMesa, setEditMesa] = useState(null)
  const navigate = useNavigate()

  const openNew = () => { setEditMesa(null); setOpen(true) }
  const openEdit = (mesa) => { setEditMesa(mesa); setOpen(true) }
  const close = () => setOpen(false)

  const handleSave = () => {
    const numero = document.getElementById('mesa-numero').value.trim()
    const capacidade = parseInt(document.getElementById('mesa-capacidade').value, 10) || 0
    if (!numero || capacidade <= 0) return
    if (editMesa) {
      setMesas((prev) => prev.map((m) => m.id === editMesa.id ? { ...m, numero, capacidade } : m))
    } else {
      const id = String(Date.now())
      setMesas((prev) => [...prev, { id, numero, capacidade, status: 'Livre' }])
    }
    close()
  }

  const remove = (id) => setMesas((prev) => prev.filter((m) => m.id !== id))

  return (
    <div>
      <Header>
        <Title>Mesas</Title>
        <AddBtn onClick={openNew}><FiPlus /> Adicionar Mesa</AddBtn>
      </Header>

      <Table>
        <thead>
          <tr>
            <Th>N°/Nome</Th>
            <Th>Capacidade</Th>
            <Th>Status</Th>
            <Th>Ações</Th>
          </tr>
        </thead>
        <tbody>
          {mesas.map((m) => (
            <tr key={m.id}>
              <Td>{m.numero}</Td>
              <Td>{m.capacidade}</Td>
              <Td>{m.status}</Td>
              <Actions>
                <IconBtn onClick={() => openEdit(m)}><FiEdit /> Editar</IconBtn>
                <IconBtn onClick={() => remove(m.id)}><FiTrash /> Excluir</IconBtn>
                <IconBtn onClick={() => navigate(`/cardapio-viewer/${m.id}`)}><FiSettings /> Gerenciar Cardápio da Mesa</IconBtn>
              </Actions>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal
        isOpen={isOpen}
        onClose={close}
        title={editMesa ? 'Editar Mesa' : 'Nova Mesa'}
        actions={[
          { label: 'Cancelar', onClick: close },
          { label: 'Salvar', onClick: handleSave, variant: 'primary' },
        ]}
      >
        <Field>
          <Label>Número/Nome da Mesa</Label>
          <Input id="mesa-numero" defaultValue={editMesa?.numero || ''} placeholder="Ex: Mesa 5" />
        </Field>
        <Field>
          <Label>Capacidade Máxima</Label>
          <Input id="mesa-capacidade" type="number" min="1" defaultValue={editMesa?.capacidade || ''} placeholder="Ex: 4" />
        </Field>
      </Modal>
    </div>
  )
}