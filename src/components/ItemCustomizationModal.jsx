import styled from 'styled-components'
import { useMemo, useState } from 'react'
import Modal from './Modal'

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px;
`
const Label = styled.label`
  font-size: 14px; color: ${({ theme }) => theme.colors.muted};
`
const Input = styled.input`
  padding: 10px 12px; border-radius: ${({ theme }) => theme.radii.sm}; border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background}; color: ${({ theme }) => theme.colors.text};
`
const Row = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap;
`
const Badge = styled.span`
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 8px;
  border-radius: ${({ theme }) => theme.radii.sm}; border: 1px solid ${({ theme }) => theme.colors.border};
`

export default function ItemCustomizationModal({ isOpen, onClose, item, onConfirm }) {
  const extras = item?.extras || []
  const cozimento = item?.cozimento || []
  const restricoes = item?.restricoesPossiveis || []

  const [qty, setQty] = useState(1)
  const [selectedExtras, setSelectedExtras] = useState(() => new Set())
  const [coz, setCoz] = useState(() => (cozimento[0] || null))
  const [restr, setRestr] = useState(() => new Set())
  const [obs, setObs] = useState('')

  const toggleExtra = (id) => {
    setSelectedExtras((prev) => {
      const s = new Set(prev)
      s.has(id) ? s.delete(id) : s.add(id)
      return s
    })
  }

  const toggleRestr = (name) => {
    setRestr((prev) => {
      const s = new Set(prev)
      s.has(name) ? s.delete(name) : s.add(name)
      return s
    })
  }

  const totalExtras = useMemo(() => {
    return [...selectedExtras].reduce((sum, id) => {
      const ex = extras.find((e) => e.id === id)
      return sum + (ex?.preco || 0)
    }, 0)
  }, [selectedExtras, extras])

  const totalUnit = useMemo(() => (item?.preco || 0) + totalExtras, [item, totalExtras])
  const total = useMemo(() => totalUnit * qty, [totalUnit, qty])

  const confirm = () => {
    onConfirm({
      id: item.id,
      nome: item.nome,
      basePrice: item.preco,
      qty,
      extras: [...selectedExtras].map((id) => extras.find((e) => e.id === id)).filter(Boolean),
      cozimento: coz,
      restricoes: [...restr],
      observacoes: obs,
      totalItem: total,
    })
    onClose()
    // reset local state (optional)
    setQty(1); setSelectedExtras(new Set()); setCoz(cozimento[0] || null); setRestr(new Set()); setObs('')
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Personalizar • ${item?.nome || ''}`}
      actions={[
        { label: 'Cancelar', onClick: onClose },
        { label: `Adicionar • R$ ${total.toFixed(2)}`, onClick: confirm, variant: 'primary' },
      ]}
    >
      <Field>
        <Label>Quantidade</Label>
        <Input type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value || 1)))} />
      </Field>

      {extras.length > 0 && (
        <Field>
          <Label>Ingredientes extras</Label>
          <Row>
            {extras.map((ex) => (
              <Badge key={ex.id} as="label">
                <input type="checkbox" checked={selectedExtras.has(ex.id)} onChange={() => toggleExtra(ex.id)} />
                <span>{ex.nome} • R$ {ex.preco.toFixed(2)}</span>
              </Badge>
            ))}
          </Row>
        </Field>
      )}

      {cozimento.length > 0 && (
        <Field>
          <Label>Nível de cozimento</Label>
          <Row>
            {cozimento.map((c) => (
              <Badge key={c} as="label">
                <input name="coz" type="radio" checked={coz === c} onChange={() => setCoz(c)} />
                <span>{c}</span>
              </Badge>
            ))}
          </Row>
        </Field>
      )}

      {restricoes.length > 0 && (
        <Field>
          <Label>Restrições alimentares</Label>
          <Row>
            {restricoes.map((r) => (
              <Badge key={r} as="label">
                <input type="checkbox" checked={restr.has(r)} onChange={() => toggleRestr(r)} />
                <span>{r}</span>
              </Badge>
            ))}
          </Row>
        </Field>
      )}

      <Field>
        <Label>Observações</Label>
        <Input type="text" placeholder="Ex: pouco sal" value={obs} onChange={(e) => setObs(e.target.value)} />
      </Field>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#6B7280' }}>Preço unitário com extras</span>
        <strong>R$ {totalUnit.toFixed(2)}</strong>
      </div>
    </Modal>
  )
}