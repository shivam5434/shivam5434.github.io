import { useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { email, type Entry } from '@/content/portfolio'
import { pageIds, pages } from '@/routing/pages'
import type { PortfolioActions } from '@/routing/portfolioActions'
import EntryDialog from '@/components/portfolio/EntryDialog'
import Icon from '@/components/ui/Icon'
import { muted, rule } from '@/components/ui/classes'
import SiteHeader from './SiteHeader'

export default function SiteLayout() {
  const pathname = useLocation().pathname.replace(/\/+$/, '') || '/'
  const [entry, setEntry] = useState<Entry | null>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const main = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)

  useEffect(() => {
    const page = pageIds.find(key => `/${key}` === pathname)
    document.title = pathname === '/' ? 'Shivam Kumar — Designer & Developer' : `${page ? pages[page].label : 'Page not found'} — Shivam Kumar`
    if (lastPath.current !== pathname) {
      dialog.current?.close()
      setCopyStatus('')
      main.current?.focus({ preventScroll: true })
      lastPath.current = pathname
    }
  }, [pathname])

  function openEntry(item: Entry, button: HTMLButtonElement) {
    trigger.current = button
    setEntry(item)
    dialog.current?.showModal()
  }

  function closeEntry() {
    trigger.current?.focus()
    setEntry(null)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied.')
    } catch {
      setCopyStatus(`Could not copy. The email address is ${email}.`)
    }
  }

  return (
    <div id="top" className="mx-auto min-h-screen max-w-[672px] px-5 pt-3 sm:px-6 sm:pt-5">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:bg-paper focus:p-3 focus:text-canvas">Skip to content</a>
      <SiteHeader />

      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <Outlet context={{ openEntry, copyEmail, copyStatus } satisfies PortfolioActions} />
        <footer className={`flex flex-wrap items-center justify-between gap-x-4 border-t ${rule} py-4 text-sm ${muted}`}>
          <span>© {new Date().getFullYear()} Shivam Kumar</span>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-paper">Back to top <Icon name="up" size={15} /></a>
        </footer>
      </main>

      <EntryDialog dialog={dialog} entry={entry} onClose={closeEntry} />
      <ScrollRestoration />
    </div>
  )
}
