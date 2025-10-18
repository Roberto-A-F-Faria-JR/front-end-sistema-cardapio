// Utilidades de persistência simples com localStorage
import { broadcast } from './realtime'

export const storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : fallback
    } catch (e) {
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (e) {
      return false
    }
  },
}

export const loadItens = (fallback = []) => storage.get('itens', fallback)
export const saveItens = (value) => { storage.set('itens', value); broadcast('itens', value) }

export const loadMonthlyMenus = () => storage.get('menusMensais', [])
export const saveMonthlyMenus = (value) => { storage.set('menusMensais', value); broadcast('menusMensais', value) }

export const loadMenuDraft = () => storage.get('menuMensalDraft', { nome: '', mes: '', itens: [] })
export const saveMenuDraft = (value) => { storage.set('menuMensalDraft', value); broadcast('menuMensalDraft', value) }