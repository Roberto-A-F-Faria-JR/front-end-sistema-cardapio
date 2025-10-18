import styled from 'styled-components'
import { useEffect, useMemo, useState } from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { categorias } from '../data/cardapios'
import { loadMenuDraft, saveMenuDraft, loadMonthlyMenus, saveMonthlyMenus } from '../data/storage'
import Toast from './Toast'
import { FiTrash, FiSave, FiEye } from 'react-icons/fi'

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

const Panel = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
`

const PanelHeader = styled.header`
  padding: 12px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const PanelTitle = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 16px;
`

const Body = styled.div`
  padding: 12px 16px;
`

const List = styled.ul`
  list-style: none;
  padding: 0; margin: 0;
  display: flex; flex-direction: column; gap: 8px;
`

const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
`

const Btn = styled.button`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 8px;
  border: none;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
`

const Controls = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap;
`

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px;
`

const Label = styled.label`
  font-size: 14px; color: ${({ theme }) => theme.colors.muted};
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

export default function MenuComposer({ itens }) {
  const [toast, setToast] = useState('')
  const [menus, setMenus] = useState(loadMonthlyMenus())
  const [draft, setDraft] = useState(loadMenuDraft())
  const [filtro, setFiltro] = useState('Todos')

  // Autosave draft
  useEffect(() => {
    saveMenuDraft(draft)
    setToast('Cardápio salvo!')
    const id = setTimeout(() => setToast(''), 1200)
    return () => clearTimeout(id)
  }, [draft])

  const itensDisponiveis = useMemo(() => {
    const base = itens.filter((i) => !draft.itens.includes(i.id))
    if (filtro === 'Todos') return base
    return base.filter((i) => i.categoria === filtro)
  }, [itens, draft.itens, filtro])

  const itensSelecionados = useMemo(() => {
    const map = new Map(itens.map((i) => [i.id, i]))
    return draft.itens.map((id) => map.get(id)).filter(Boolean)
  }, [draft.itens, itens])

  const handleDropToSelected = (id) => {
    setDraft((d) => d.itens.includes(id) ? d : { ...d, itens: [...d.itens, id] })
  }
  const removeSelected = (id) => setDraft((d) => ({ ...d, itens: d.itens.filter((x) => x !== id) }))
  const clearSelected = () => setDraft((d) => ({ ...d, itens: [] }))

  const saveMenuFinal = () => {
    if (!draft.nome.trim() || !draft.mes) { setToast('Informe nome e mês'); return }
    const novo = { id: String(Date.now()), ...draft }
    const next = [...menus, novo]
    setMenus(next)
    saveMonthlyMenus(next)
    setToast('Cardápio mensal criado!')
  }

  return (
    <div>
      <Panel aria-labelledby="compose-title">
        <PanelHeader>
          <PanelTitle id="compose-title">Compor Cardápio Mensal</PanelTitle>
          <Controls>
            <Btn onClick={saveMenuFinal} aria-label="Salvar cardápio"><FiSave /> Salvar</Btn>
            <Btn onClick={clearSelected} aria-label="Limpar seleção"><FiTrash /> Limpar</Btn>
          </Controls>
        </PanelHeader>
        <Body>
          <Field>
            <Label>Nome do Cardápio <span aria-hidden>*</span></Label>
            <Input value={draft.nome} onChange={(e) => setDraft({ ...draft, nome: e.target.value })} aria-required />
          </Field>
          <Field>
            <Label>Mês <span aria-hidden>*</span></Label>
            <Select value={draft.mes} onChange={(e) => setDraft({ ...draft, mes: e.target.value })} aria-required>
              <option value="">Selecione</option>
              {['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </Select>
          </Field>
        </Body>
      </Panel>

      <Wrapper>
        <Panel aria-labelledby="available-title">
          <PanelHeader>
            <PanelTitle id="available-title">Itens disponíveis</PanelTitle>
            <Select aria-label="Filtrar por categoria" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
              {['Todos', ...categorias].map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </PanelHeader>
          <Body>
            <DndContext collisionDetection={closestCenter} onDragEnd={(event) => {
              const id = event.active?.id
              const overId = event.over?.id
              if (id && overId === 'selected-container') handleDropToSelected(String(id))
            }}>
              <List role="list">
                {itensDisponiveis.map((i) => (
                  <Item key={i.id} id={i.id} draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', i.id) }}>
                    <div>
                      <strong>{i.nome}</strong>
                      <div style={{ color: '#6B7280', fontSize: 12 }}>{i.categoria} • R$ {i.preco.toFixed(2)}</div>
                    </div>
                    <Btn onClick={() => handleDropToSelected(i.id)}>Adicionar</Btn>
                  </Item>
                ))}
              </List>
              <div id="selected-container" />
            </DndContext>
          </Body>
        </Panel>

        <Panel aria-labelledby="selected-title">
          <PanelHeader>
            <PanelTitle id="selected-title">Menu em criação</PanelTitle>
          </PanelHeader>
          <Body>
            <DndContext onDragEnd={(event) => {
              const { active, over } = event
              if (!active?.id || !over?.id) return
              if (active.id !== over.id) {
                const currentIds = draft.itens
                const oldIndex = currentIds.indexOf(String(active.id))
                const newIndex = currentIds.indexOf(String(over.id))
                if (oldIndex !== -1 && newIndex !== -1) {
                  const ordered = arrayMove(currentIds, oldIndex, newIndex)
                  setDraft((d) => ({ ...d, itens: ordered }))
                }
              }
            }}>
              <SortableContext items={draft.itens} strategy={verticalListSortingStrategy}>
                <List role="list">
                  {itensSelecionados.map((i) => (
                    <Item key={i.id} id={i.id}>
                      <div>
                        <strong>{i.nome}</strong>
                        <div style={{ color: '#6B7280', fontSize: 12 }}>{i.categoria} • R$ {i.preco.toFixed(2)}</div>
                      </div>
                      <Controls>
                        <Btn onClick={() => removeSelected(i.id)} aria-label={`Remover ${i.nome}`}><FiTrash /></Btn>
                      </Controls>
                    </Item>
                  ))}
                </List>
              </SortableContext>
            </DndContext>
          </Body>
        </Panel>
      </Wrapper>

      <Panel aria-labelledby="preview-title" style={{ marginTop: 16 }}>
        <PanelHeader>
          <PanelTitle id="preview-title"><FiEye /> Pré-visualização</PanelTitle>
        </PanelHeader>
        <Body>
          <List>
            {itensSelecionados.map((i) => (
              <Item key={i.id}>
                <div>
                  <strong>{i.nome}</strong>
                  <div style={{ color: '#6B7280', fontSize: 12 }}>{i.descricao}</div>
                </div>
                <span>R$ {i.preco.toFixed(2)}</span>
              </Item>
            ))}
            {itensSelecionados.length === 0 && (
              <div style={{ padding: 12, color: '#6B7280' }}>Adicione itens para visualizar o menu.</div>
            )}
          </List>
        </Body>
      </Panel>

      <Toast message={toast} onHide={() => setToast('')} />
    </div>
  )
}