import { useState, useEffect } from 'react'

export default function Toast({ message, type = 'success', onDone }) {
  useEffect(() => {
    const t = setTimeout(() => onDone?.(), 3000)
    return () => clearTimeout(t)
  }, [onDone])

  if (!message) return null

  const colors = {
    success: 'bg-neon/20 border-neon/50 text-neon',
    error: 'bg-red-500/20 border-red-500/50 text-red-300',
    info: 'bg-blue-500/20 border-blue-500/50 text-blue-300',
  }

  return (
    <div className={`fixed bottom-6 right-6 z-[200] px-5 py-3 rounded-xl border glass ${colors[type]} animate-fade-in-up shadow-lg`}>
      {message}
    </div>
  )
}

export function useToast() {
  const [toast, setToast] = useState({ message: '', type: 'success' })

  const showToast = (message, type = 'success') => setToast({ message, type })
  const hideToast = () => setToast({ message: '', type: 'success' })

  return { toast, showToast, hideToast }
}
