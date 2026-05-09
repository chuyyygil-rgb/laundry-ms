import { useState, useCallback } from 'react'

let _setToasts = null

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  _setToasts = setToasts
  return (
    <>
      {children}
      <div className="toast-wrap">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>
    </>
  )
}

export function useToast() {
  const show = useCallback((message, type = 'success') => {
    if (!_setToasts) return
    const id = Date.now()
    _setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => _setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  return {
    success: (msg) => show(msg, 'success'),
    error:   (msg) => show(msg, 'error'),
  }
}
