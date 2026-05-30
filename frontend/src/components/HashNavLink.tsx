import { Link, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

type Props = {
  id: string
  className?: string
  children: ReactNode
}

/** Якорная навигация по секциям главной (работает с basename GitHub Pages). */
export function HashNavLink({ id, className, children }: Props) {
  const { pathname } = useLocation()
  const onHome = pathname === '/' || pathname.endsWith('/')

  if (onHome) {
    return (
      <a
        href={`#${id}`}
        className={className}
        onClick={(event) => {
          event.preventDefault()
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.replaceState(null, '', `#${id}`)
        }}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={{ pathname: '/', hash: id }} className={className}>
      {children}
    </Link>
  )
}
