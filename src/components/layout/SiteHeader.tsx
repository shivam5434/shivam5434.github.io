import { useLayoutEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { navigation, pages } from '@/routing/pages'
import Icon from '@/components/ui/Icon'
import { glassSurface, muted, springPress } from '@/components/ui/classes'

export default function SiteHeader() {
  const { pathname } = useLocation()
  const [hovered, setHovered] = useState('')
  const [focused, setFocused] = useState('')
  const shell = useRef<HTMLDivElement>(null)
  const indicator = useRef<HTMLSpanElement>(null)
  const highlighted = hovered || focused || (pathname === '/' ? '' : pathname)

  useLayoutEffect(() => {
    const glass = shell.current
    const highlight = indicator.current
    if (!glass || !highlight) return
    const links = Array.from(glass.querySelectorAll('a'))
    const target = links.find(link => link.dataset.route === highlighted)
    if (!target) {
      highlight.style.opacity = '0'
      return
    }
    const placeHighlight = () => {
      if (!target.offsetWidth) {
        highlight.style.opacity = '0'
        return
      }
      const appearing = !highlight.style.opacity || highlight.style.opacity === '0'
      if (appearing) highlight.style.transitionProperty = 'opacity'
      highlight.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop + 4}px, 0)`
      highlight.style.width = `${target.offsetWidth}px`
      highlight.style.height = `${target.offsetHeight - 8}px`
      if (appearing) {
        highlight.getBoundingClientRect()
        highlight.style.removeProperty('transition-property')
      }
      highlight.style.opacity = '1'
    }
    placeHighlight()
    const resize = new ResizeObserver(placeHighlight)
    resize.observe(glass)
    links.forEach(link => resize.observe(link))
    return () => resize.disconnect()
  }, [highlighted])

  function linkEvents(path: string) {
    return {
      'data-route': path,
      onPointerEnter: (event: PointerEvent<HTMLAnchorElement>) => {
        if (event.pointerType !== 'touch') setHovered(path)
      },
      onFocus: (event: FocusEvent<HTMLAnchorElement>) => {
        if (event.currentTarget.matches(':focus-visible')) setFocused(path)
      },
      onBlur: () => setFocused(''),
    }
  }

  return <header className="sticky top-3 z-20 sm:top-4">
    <div ref={shell} onPointerLeave={() => setHovered('')} onPointerCancel={() => setHovered('')} className={`${glassSurface} relative flex flex-wrap items-center justify-between gap-x-2 rounded-2xl px-2.5 py-1 backdrop-blur-xl backdrop-saturate-150 sm:flex-nowrap sm:px-3`}>
      <span ref={indicator} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-0 w-0 rounded-full border border-honey/20 bg-honey/12 bg-[linear-gradient(180deg,#f4d78f20,transparent)] opacity-0 shadow-[inset_0_1px_0_#f4d78f30,0_2px_8px_#0004] motion-safe:[transition:transform_420ms_var(--ease-spring),width_420ms_var(--ease-spring),height_420ms_var(--ease-spring),opacity_140ms_ease]" />
      <Link to="/" {...linkEvents('/')} aria-current={pathname === '/' ? 'page' : undefined} className={`relative z-10 hidden min-h-11 shrink-0 items-center rounded-full px-2 text-sm font-semibold sm:inline-flex ${springPress}`}>
        Shivam Kumar
      </Link>
      <nav aria-label="Main navigation" className="flex w-full flex-wrap items-center justify-between sm:w-auto sm:justify-center sm:gap-x-0.5">
        {navigation.map(id => {
          const path = `/${id}`
          const selected = pathname === path
          return <Link key={id} to={path} {...linkEvents(path)} aria-current={selected ? 'page' : undefined} className={`relative z-10 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-sm sm:px-2 ${springPress} ${selected || highlighted === path ? 'text-paper' : muted}`}>{pages[id].label}</Link>
        })}
      </nav>
      <Link to="/connect" {...linkEvents('/connect')} aria-current={pathname === '/connect' ? 'page' : undefined} className={`relative z-10 hidden min-h-11 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm sm:inline-flex ${springPress}`}>
        Connect <Icon name="up" size={14} />
      </Link>
    </div>
  </header>
}
