import styled from 'styled-components'
import { useParams } from 'react-router-dom'
import { categorias, itens as initialItens, mesaCardapioMap } from '../data/cardapios'
import { mesas } from '../data/mesas'
import { useEffect, useMemo, useState } from 'react'
import Toast from '../components/Toast'
import ItemCustomizationModal from '../components/ItemCustomizationModal'
import { loadItens } from '../data/storage'
import { subscribe } from '../data/realtime'
import { addOrderItem } from '../data/orders'
import { FiSearch, FiStar, FiTag, FiClock, FiPlus, FiCheckCircle } from 'react-icons/fi'

const Wrapper = styled.div`
  min-height: 100%;
  display: grid;
  place-items: start center;
  padding: 16px;
`

const Phone = styled.div`
  width: 100%;
  max-width: 640px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadow.md};
  overflow: hidden;
`

const Header = styled.header`
  padding: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;
`

const Brand = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.secondary};
`

const Mesa = styled.div`
  margin-top: 4px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
`

const TopControls = styled.div`
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  flex-wrap: wrap;
  align-items: center;
`

const SearchInput = styled.input`
  flex: 1;
  min-width: 200px;
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
`

const ToggleBtn = styled.button`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.background};
  color: ${({ $active }) => $active ? 'white' : 'inherit'};
  cursor: pointer;
`

const Filters = styled.div`
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  flex-wrap: wrap;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Chip = styled.button`
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.background};
  color: ${({ $active }) => $active ? 'white' : 'inherit'};
  cursor: pointer;
`

const InfoBar = styled.div`
  padding: 8px 16px;
  display: flex; align-items: center; gap: 8px;
  color: ${({ theme }) => theme.colors.muted};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const List = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  padding: 16px;
`

const Item = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Title = styled.div`
  font-weight: 600;
  display: flex; align-items: center; gap: 6px;
`

const Desc = styled.div`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
`

const Price = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`

const Tags = styled.div`
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
`

const Availability = styled.span`
  display: inline-flex; align-items: center; gap: 6px;
  color: ${({ $ok, theme }) => $ok ? theme.colors.success : theme.colors.error};
`

const AddBtn = styled.button`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 10px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: none;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`

export default function CardapioViewer() {
  const { mesaId } = useParams()
  const mesa = mesas.find((m) => m.id === mesaId)

  const [filtro, setFiltro] = useState('Todos')
  const [busca, setBusca] = useState('')
  const [promoOnly, setPromoOnly] = useState(false)
  const [itensAll, setItensAll] = useState(() => loadItens(initialItens))
  const [toast, setToast] = useState('')
  const [customItem, setCustomItem] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [syncStatus, setSyncStatus] = useState('idle')

  useEffect(() => {
    setItensAll(loadItens(initialItens))
    const offItens = subscribe('itens', (value) => setItensAll(value))
    const offSync = subscribe('orders:sync', (ev) => {
      if (ev?.mesaId === mesaId) {
        setSyncStatus('synced')
        setToast('Pedido sincronizado com a cozinha')
        setTimeout(() => setSyncStatus('idle'), 2500)
      }
    })
    return () => { offItens && offItens(); offSync && offSync() }
  }, [mesaId])

  const itensMesa = useMemo(() => {
    const ids = mesaCardapioMap[mesaId] || []
    const byId = new Map(itensAll.map((i) => [i.id, i]))
    return ids.map((id) => byId.get(id)).filter(Boolean)
  }, [mesaId, itensAll])

  const itensFiltrados = useMemo(() => {
    let arr = itensMesa
    if (filtro !== 'Todos') arr = arr.filter((i) => i.categoria === filtro)
    if (promoOnly) arr = arr.filter((i) => i.promocao)
    if (busca.trim()) {
      const q = busca.toLowerCase()
      arr = arr.filter((i) => i.nome.toLowerCase().includes(q) || i.descricao.toLowerCase().includes(q))
    }
    return arr
  }, [filtro, itensMesa, busca, promoOnly])

  const openCustomize = (item) => { setCustomItem(item); setIsModalOpen(true) }
  const closeCustomize = () => { setIsModalOpen(false); setCustomItem(null) }

  const handleAdd = (orderItem) => {
    addOrderItem(mesaId, orderItem)
    setToast(`Adicionado: ${orderItem.qty}× ${orderItem.nome}`)
  }

  return (
    <Wrapper>
      <Phone>
        <Header>
          <Brand>Restaurante Pro</Brand>
          <Mesa>{mesa ? mesa.numero : `Mesa ${mesaId}`}</Mesa>
        </Header>

        <TopControls>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flex: 1 }}>
            <FiSearch />
            <SearchInput placeholder="Buscar itens" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar" />
          </div>
          <ToggleBtn $active={promoOnly} onClick={() => setPromoOnly((v) => !v)} aria-pressed={promoOnly} aria-label="Filtrar promoções">
            <FiTag /> Promoções
          </ToggleBtn>
        </TopControls>

        <Filters>
          {['Todos', ...categorias].map((c) => (
            <Chip key={c} $active={c === filtro} onClick={() => setFiltro(c)}>{c}</Chip>
          ))}
        </Filters>

        <InfoBar>
          {syncStatus === 'synced' ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <FiCheckCircle color="#10B981" /> Pedido sincronizado
            </span>
          ) : (
            <span>Carrinho pronto para receber itens da mesa.</span>
          )}
        </InfoBar>

        <List>
          {itensFiltrados.map((i) => (
            <Item key={i.id}>
              <Title>
                {i.nome}
                {i.destaque && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#F59E0B' }}><FiStar /> Destaque</span>}
                {i.promocao && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#EF4444' }}><FiTag /> -{i.promocao.percent}%</span>}
              </Title>
              <Desc>{i.descricao}</Desc>
              <Tags>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><FiClock /> {i.preparoMin} min</span>
                <Availability $ok={i.disponivel}>{i.disponivel ? 'Disponível' : 'Indisponível'}</Availability>
                <span>{i.categoria}</span>
              </Tags>
              <Price>
                {i.promocao ? (
                  <>
                    <span style={{ textDecoration: 'line-through', opacity: 0.7, marginRight: 6 }}>R$ {i.preco.toFixed(2)}</span>
                    <span>R$ {(i.preco * (1 - i.promocao.percent/100)).toFixed(2)}</span>
                  </>
                ) : (
                  <>R$ {i.preco.toFixed(2)}</>
                )}
              </Price>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <AddBtn onClick={() => openCustomize(i)} disabled={!i.disponivel} aria-disabled={!i.disponivel}>
                  <FiPlus /> Adicionar ao Pedido
                </AddBtn>
              </div>
            </Item>
          ))}
          {itensFiltrados.length === 0 && (
            <div style={{ padding: 12, color: '#6B7280' }}>Nenhum item encontrado.</div>
          )}
        </List>
      </Phone>

      <ItemCustomizationModal isOpen={isModalOpen} onClose={closeCustomize} item={customItem} onConfirm={handleAdd} />
      <Toast message={toast} onHide={() => setToast('')} />
    </Wrapper>
  )
}