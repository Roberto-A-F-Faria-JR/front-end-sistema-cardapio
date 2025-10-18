import { storage } from './storage'
import { broadcast } from './realtime'

export const loadOrders = () => storage.get('orders', {})
export const saveOrders = (orders) => { storage.set('orders', orders); broadcast('orders', orders) }

export const loadOrderByMesa = (mesaId) => {
  const orders = loadOrders()
  return orders[mesaId] || { mesaId, status: 'open', items: [], total: 0 }
}

export const addOrderItem = (mesaId, orderItem) => {
  const orders = loadOrders()
  const order = orders[mesaId] || { mesaId, status: 'open', items: [], total: 0 }
  order.items.push(orderItem)
  order.total = order.items.reduce((sum, it) => sum + it.totalItem, 0)
  orders[mesaId] = order
  saveOrders(orders)
  simulateSync(mesaId)
  return order
}

export const clearOrder = (mesaId) => {
  const orders = loadOrders()
  orders[mesaId] = { mesaId, status: 'open', items: [], total: 0 }
  saveOrders(orders)
}

export const subscribeOrders = (handler) => {
  // Consumers podem usar subscribe('orders', handler) diretamente; aqui expomos conveniência
  // Mantido simples para evitar import circular
}

function simulateSync(mesaId) {
  // Simula sincronização com sistema de pedidos do restaurante
  // Em um sistema real, aqui faria request ao backend e emitiria eventos de confirmação
  setTimeout(() => {
    broadcast('orders:sync', { mesaId, status: 'synced', at: Date.now() })
  }, 500)
}