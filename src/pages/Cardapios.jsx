import styled from 'styled-components'
import { useState, useEffect } from 'react'
import { categorias, itens as initialItens } from '../data/cardapios'
import Modal from '../components/Modal'
import Toast from '../components/Toast'
import MenuComposer from '../components/MenuComposer'
import { loadItens, saveItens } from '../data/storage'
import { FiPlus, FiEdit, FiTrash } from 'react-icons/fi'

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

const TabBar = styled.div`
  display: inline-flex;
  gap: 8px;
  margin-bottom: 12px;
`

const Tab = styled.button`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.background};
  color: ${({ $active }) => $active ? 'white' : 'inherit'};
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

const ErrorMsg = styled.span`
  color: ${({ theme }) => theme.colors.error};
  font-size: 12px;
`

const Input = styled.input`
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
`

const Select = styled.select`
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
`

export default function Cardapios() {
  const [itens, setItens] = useState(loadItens(initialItens))
  const [isOpen, setOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [tab, setTab] = useState('itens')
  const [toast, setToast] = useState('')
  const [errors, setErrors] = useState({})
  const [didInit, setDidInit] = useState(false)

  useEffect(() => {
    if (!didInit) { setDidInit(true); return }
    saveItens(itens)
    setToast('Alterações salvas!')
    const id = setTimeout(() => setToast(''), 1200)
    return () => clearTimeout(id)
  }, [itens, didInit])

  const openNew = () => { setEditItem(null); setErrors({}); setOpen(true) }
  const openEdit = (item) => { setEditItem(item); setErrors({}); setOpen(true) }
  const close = () => setOpen(false)

  const handleSave = () => {
    const nomeEl = document.getElementById('item-nome')
    const descEl = document.getElementById('item-descricao')
    const precoEl = document.getElementById('item-preco')
    const catEl = document.getElementById('item-categoria')
    const nome = nomeEl.value.trim()
    const descricao = descEl.value.trim()
    const preco = parseFloat(precoEl.value)
    const categoria = catEl.value
    const errs = {
      nome: !nome ? 'Nome é obrigatório' : '',
      descricao: !descricao ? 'Descrição é obrigatória' : '',
      preco: isNaN(preco) ? 'Preço válido é obrigatório' : '',
      categoria: !categoria ? 'Categoria é obrigatória' : '',
    }
    setErrors(errs)
    if (errs.nome || errs.descricao || errs.preco || errs.categoria) return
    if (editItem) {
      setItens((prev) => prev.map((i) => i.id === editItem.id ? { ...i, nome, descricao, preco, categoria } : i))
    } else {
      const id = String(Date.now())
      setItens((prev) => [...prev, { id, nome, descricao, preco, categoria }])
    }
    close()
  }

  const remove = (id) => setItens((prev) => prev.filter((i) => i.id !== id))

  return (
    <div>
      <Header>
        <Title>Cardápios</Title>
        {tab === 'itens' && (
          <AddBtn onClick={openNew}><FiPlus /> Adicionar Item</AddBtn>
        )}
      </Header>

      <TabBar role="tablist" aria-label="Navegação">
        <Tab role="tab" aria-selected={tab === 'itens'} $active={tab === 'itens'} onClick={() => setTab('itens')}>Itens</Tab>
        <Tab role="tab" aria-selected={tab === 'compose'} $active={tab === 'compose'} onClick={() => setTab('compose')}>Criar Cardápio</Tab>
      </TabBar>

      {tab === 'itens' ? (
        <>
          <Table>
            <thead>
              <tr>
                <Th>Nome</Th>
                <Th>Descrição</Th>
                <Th>Preço</Th>
                <Th>Categoria</Th>
                <Th>Ações</Th>
              </tr>
            </thead>
            <tbody>
              {itens.map((i) => (
                <tr key={i.id}>
                  <Td>{i.nome}</Td>
                  <Td>{i.descricao}</Td>
                  <Td>R$ {i.preco.toFixed(2)}</Td>
                  <Td>{i.categoria}</Td>
                  <Actions>
                    <IconBtn onClick={() => openEdit(i)}><FiEdit /> Editar</IconBtn>
                    <IconBtn onClick={() => remove(i.id)}><FiTrash /> Excluir</IconBtn>
                  </Actions>
                </tr>
              ))}
            </tbody>
          </Table>

          <Modal
            isOpen={isOpen}
            onClose={close}
            title={editItem ? 'Editar Item' : 'Novo Item'}
            actions={[
              { label: 'Cancelar', onClick: close },
              { label: 'Salvar', onClick: handleSave, variant: 'primary' },
            ]}
          >
            <Field>
              <Label>Nome <span aria-hidden>*</span></Label>
              <Input id="item-nome" defaultValue={editItem?.nome || ''} placeholder="Ex: Brigadeiro" required aria-invalid={Boolean(errors.nome)} aria-describedby={errors.nome ? 'err-nome' : undefined} />
              {errors.nome && <ErrorMsg id="err-nome">{errors.nome}</ErrorMsg>}
            </Field>
            <Field>
              <Label>Descrição <span aria-hidden>*</span></Label>
              <Input id="item-descricao" defaultValue={editItem?.descricao || ''} placeholder="Ex: Chocolate 60%" required aria-invalid={Boolean(errors.descricao)} aria-describedby={errors.descricao ? 'err-desc' : undefined} />
              {errors.descricao && <ErrorMsg id="err-desc">{errors.descricao}</ErrorMsg>}
            </Field>
            <Field>
              <Label>Preço <span aria-hidden>*</span></Label>
              <Input id="item-preco" type="number" step="0.01" defaultValue={editItem?.preco || ''} placeholder="Ex: 25.90" required aria-invalid={Boolean(errors.preco)} aria-describedby={errors.preco ? 'err-preco' : undefined} />
              {errors.preco && <ErrorMsg id="err-preco">{errors.preco}</ErrorMsg>}
            </Field>
            <Field>
              <Label>Categoria <span aria-hidden>*</span></Label>
              <Select id="item-categoria" defaultValue={editItem?.categoria || categorias[0]} required aria-invalid={Boolean(errors.categoria)} aria-describedby={errors.categoria ? 'err-cat' : undefined}>
                {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
              {errors.categoria && <ErrorMsg id="err-cat">{errors.categoria}</ErrorMsg>}
            </Field>
          </Modal>
        </>
      ) : (
        <MenuComposer itens={itens} />
      )}

      <Toast message={toast} onHide={() => setToast('')} />
    </div>
  )
}