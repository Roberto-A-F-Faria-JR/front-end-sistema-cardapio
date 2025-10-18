// Utilitário simples para eventos em tempo real via BroadcastChannel

export const broadcast = (name, payload) => {
  try {
    const ch = new BroadcastChannel(name)
    ch.postMessage(payload)
    ch.close()
  } catch {}
  // Fallback em eventos DOM
  try { window.dispatchEvent(new CustomEvent(`rt:${name}`, { detail: payload })) } catch {}
}

export const subscribe = (name, handler) => {
  let ch = null
  try {
    ch = new BroadcastChannel(name)
    ch.onmessage = (ev) => handler(ev.data)
  } catch {}

  const fn = (ev) => handler(ev.detail)
  window.addEventListener(`rt:${name}`, fn)

  const onStorage = (e) => {
    if (e.key === name && e.newValue) {
      try { handler(JSON.parse(e.newValue)) } catch {}
    }
  }
  window.addEventListener('storage', onStorage)

  return () => {
    try { ch && ch.close() } catch {}
    window.removeEventListener(`rt:${name}`, fn)
    window.removeEventListener('storage', onStorage)
  }
}