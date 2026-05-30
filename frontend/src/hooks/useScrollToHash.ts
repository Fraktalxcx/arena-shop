import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Прокрутка к #meta / #heroes после перехода на главную. */
export function useScrollToHash() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = hash.replace(/^#/, '')
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [hash, pathname])
}
