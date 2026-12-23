import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createBrowserRouter, Link, Outlet, RouterProvider, ScrollRestoration, useLocation, useOutletContext } from 'react-router'

const pages = {
  about: { label: 'About', title: 'About me' },
  work: { label: 'Work', title: 'Where I’ve worked' },
  projects: { label: 'Projects', title: 'Selected projects' },
  writing: { label: 'Writing', title: 'Notes from the desk' },
  shelf: { label: 'Shelf', title: 'From the bookshelf' },
  connect: { label: 'Connect', title: 'Let’s talk.' },
} as const
type Page = keyof typeof pages
const navigation: Page[] = ['about', 'work', 'projects', 'writing', 'shelf']
const homeSections: Exclude<Page, 'about'>[] = ['projects', 'work', 'writing', 'shelf', 'connect']
const marginNotes: Partial<Record<Page, string>> = {
  projects: 'a few things I’ve made',
  writing: 'thinking out loud',
  shelf: 'worth a reread',
  connect: 'say hi!',
}
const bio = 'Backend Engineer, i love to study Operating System internals, Distributed systems, networking. This is where I share what I’m building, writing, and reading.'

type Entry = { title: string; meta: string; description: string; body: string }
type PortfolioActions = {
  openEntry: (item: Entry, button: HTMLButtonElement) => void
  copyEmail: () => Promise<void>
  copyStatus: string
}

const projects = [
  { title: 'Signal Room', meta: 'DEVELOPER TOOLS', description: 'A calmer way to understand what your systems are doing.', body: 'Signal Room is a concept for an observability workspace that puts the most useful clues first. The prototype explores how a timeline, service map, and incident notes can help someone pick up an investigation without losing context.' },
  { title: 'Commonplace', meta: 'PERSONAL KNOWLEDGE', description: 'A small digital home for the ideas worth keeping.', body: 'Commonplace is a notebook concept for saving passages, making connections, and revisiting ideas. Instead of asking you to organize everything up front, it lets patterns emerge as you write.' },
]

const notes = [
  { title: 'In praise of boring software', meta: 'ENGINEERING · 3 MIN READ', description: 'On choosing tools that leave room for the actual work.', body: 'A familiar tool gives you a good idea of what will break and how to fix it. That doesn’t mean you should never try anything new. It means novelty has to earn the attention it asks for. Start with what you know, pay attention to where it falls short, and experiment there.' },
  { title: 'A small case for building in public', meta: 'PROCESS · 2 MIN READ', description: 'Share what you tried, not just what worked.', body: 'A polished announcement rarely explains the decisions that made a project interesting. A rough sketch, a discarded approach, or a question you haven’t answered yet can be more useful to someone doing similar work.' },
  { title: 'The little things are the thing', meta: 'DESIGN · 2 MIN READ', description: 'What empty states and error messages tell us about a product.', body: 'The most revealing parts of a product are the moments when it has nothing to show, or when something goes wrong. A good empty state tells you what belongs there. A good error tells you what happened and what you can do next.' },
]

const books = [
  { title: 'A Philosophy of Software Design', meta: 'JOHN OUSTERHOUT', description: 'On the accumulation of complexity.', body: 'A useful reminder to judge an abstraction by how much complexity it hides, not by how little code it contains.' },
  { title: 'The Creative Act', meta: 'RICK RUBIN', description: 'On paying closer attention.', body: 'The parts I return to are about noticing: what gets your attention before you know why, and what changes when you make time to look again.' },
  { title: 'Braiding Sweetgrass', meta: 'ROBIN WALL KIMMERER', description: 'On reciprocity and the living world.', body: 'Kimmerer brings botany and Indigenous knowledge into conversation, asking what it means to give back to the places that sustain us.' },
]

const shelfGroups: { label: string; entries: Entry[] }[] = [
  { label: 'Papers', entries: [] },
  { label: 'Books', entries: books },
]

const experience = [
  { role: 'Independent designer & developer', place: 'Independent', date: '2023 — PRESENT', text: 'Building web products and prototypes, from the first sketch to the final details.' },
  { role: 'Product engineer', place: 'Studio North', date: '2020 — 2023', text: 'Worked with a small product team on design systems, interfaces, and internal tools.' },
]

const email = 'hello@example.com'
const muted = 'text-muted'
const mono = 'font-mono text-xs tracking-[0.13em] uppercase'
const rule = 'border-line'
const section = `border-b ${rule} py-9 sm:py-11`
const springPress = 'transition-colors motion-safe:[transition:scale_420ms_var(--ease-spring),background-color_160ms_ease,color_160ms_ease] motion-safe:active:scale-[0.94]'
const pill = `inline-flex min-h-11 items-center gap-2 rounded-md px-3.5 text-sm ${springPress}`

function Icon({ name, size = 18 }: { name: 'up' | 'mail' | 'close' | 'copy'; size?: number }) {
  const paths = {
    up: 'M6 18 18 6M7 6h11v11',
    mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
    close: 'm6 6 12 12M18 6 6 18',
    copy: 'M8 8h12v12H8zM4 16V4h12',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function MarginNote({ children }: { children: string }) {
  return <span className="inline-flex max-w-full items-center gap-2 text-ink-note">
    <svg aria-hidden="true" className="h-6 w-9 shrink-0" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M35 6C26 15 13 19 4 12m6-3-7 2 3 7" />
    </svg>
    <span className="-rotate-3 font-handwritten text-[1.65rem] leading-none">{children}</span>
  </span>
}

function SketchedUnderline({ children }: { children: string }) {
  return <span className="relative inline-block max-w-full pb-2">
    {children}
    <svg aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-2 w-full text-ink-note" viewBox="0 0 180 10" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round">
      <path vectorEffect="non-scaling-stroke" d="M2 7C43 1 106-1 178 5M27 9c32-3 67-5 109-4" />
    </svg>
  </span>
}

function SectionTitle({ number, label, page }: { number: string; label: string; page: Page }) {
  const note = marginNotes[page]
  const title = pages[page].title
  return <div className="mb-5">
    <p className={`${mono} ${muted} mb-2`}>{number} / {label}</p>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <h2 className="text-[clamp(1.75rem,5vw,2.25rem)] leading-tight font-medium tracking-[-0.05em]">{page === 'projects' ? <SketchedUnderline>{title}</SketchedUnderline> : title}</h2>
      {note && <MarginNote>{note}</MarginNote>}
    </div>
  </div>
}

function SiteHeader() {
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
      onPointerEnter: (event: React.PointerEvent<HTMLAnchorElement>) => {
        if (event.pointerType !== 'touch') setHovered(path)
      },
      onFocus: (event: React.FocusEvent<HTMLAnchorElement>) => {
        if (event.currentTarget.matches(':focus-visible')) setFocused(path)
      },
      onBlur: () => setFocused(''),
    }
  }

  return <header className="sticky top-3 z-20 sm:top-4">
    <div ref={shell} onPointerLeave={() => setHovered('')} onPointerCancel={() => setHovered('')} className="relative flex flex-wrap items-center justify-between gap-x-2 rounded-2xl border border-white/10 bg-[#24211e]/85 bg-[linear-gradient(155deg,#ffffff0d,transparent_65%)] px-2.5 py-1 shadow-[0_6px_24px_#0004,inset_0_1px_0_#ffffff0a] backdrop-blur-xl sm:flex-nowrap sm:px-3">
      <span ref={indicator} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-0 w-0 rounded-full bg-honey/12 opacity-0 shadow-[inset_0_1px_0_#f4d78f26] motion-safe:[transition:transform_420ms_var(--ease-spring),width_420ms_var(--ease-spring),height_420ms_var(--ease-spring),opacity_140ms_ease]" />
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

function EntryRow({ item, index, categoryOnly = false, onOpen }: { item: Entry; index?: number; categoryOnly?: boolean; onOpen: (item: Entry, button: HTMLButtonElement) => void }) {
  return <li className={index === undefined ? '' : `overflow-hidden rounded-lg border ${rule} bg-panel`}>
    <button type="button" onClick={event => onOpen(item, event.currentTarget)} className="group flex min-h-11 w-full items-center gap-3 rounded-[inherit] px-3.5 py-3.5 text-left transition-colors hover:bg-hover focus-visible:-outline-offset-2 sm:gap-4 sm:px-4">
      {index !== undefined && <span aria-hidden="true" className={`${mono} ${muted} self-start pt-1.5`}>{String(index + 1).padStart(2, '0')}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-medium tracking-tight">{item.title}</span>
        <span className={`mt-0.5 block text-sm leading-relaxed ${muted}`}>{categoryOnly ? item.meta : item.description}</span>
      </span>
      {!categoryOnly && <span className={`${mono} ${muted} hidden shrink-0 sm:block`}>{item.meta}</span>}
      <span className="shrink-0 text-muted group-hover:text-paper motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-spring motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"><Icon name="up" size={16} /></span>
    </button>
  </li>
}

function Shelf({ heading: Heading, onOpen }: { heading: 'h2' | 'h3'; onOpen: PortfolioActions['openEntry'] }) {
  const id = useId()
  return <div className="space-y-7">
    {shelfGroups.map(({ label, entries }) => {
      const headingId = `${id}-${label.toLowerCase()}`
      return <section key={label} aria-labelledby={headingId}>
        <Heading id={headingId} className="mb-2 text-base font-medium tracking-tight">{label}</Heading>
        {entries.length ? <ul className={`divide-y divide-line border-y ${rule}`}>
          {entries.map(item => <EntryRow key={item.title} item={item} categoryOnly onOpen={onOpen} />)}
        </ul> : <p className={`border-y ${rule} px-3.5 py-3.5 text-sm ${muted} sm:px-4`}>No papers listed yet.</p>}
      </section>
    })}
  </div>
}

function SectionContent({ page, shelfHeading = 'h3' }: { page: Page; shelfHeading?: 'h2' | 'h3' }) {
  const { openEntry, copyEmail, copyStatus } = useOutletContext<PortfolioActions>()
  if (page === 'about') return <div className={`max-w-prose space-y-3 text-base leading-relaxed ${muted}`}>
    <p>{bio}</p>
    <p>I work at the intersection of design and code. I like understanding how a product works all the way through, from what happens when you click a button to how it feels when something goes wrong.</p>
    <p>Away from the screen, I collect book recommendations, take long walks, and keep a notebook for ideas that don’t have a home yet.</p>
  </div>
  if (page === 'work') return <ol className={`divide-y ${rule} divide-line border-y`}>{experience.map(job => <li className="py-4" key={job.role}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><h3 className="text-base font-medium">{job.role}</h3><span className={`${mono} ${muted}`}>{job.date}</span></div>
    <p className={`mt-1 text-sm ${muted}`}>{job.place} · {job.text}</p>
  </li>)}</ol>
  if (page === 'connect') return <>
    <p className={`mb-5 max-w-[520px] text-base leading-relaxed ${muted}`}>If you’re working on something interesting, have a book to recommend, or just want to say hello, drop me a line.</p>
    <div className="flex flex-wrap gap-3">
      <a href={`mailto:${email}`} className={`${pill} bg-honey font-semibold text-canvas hover:bg-honey-hover focus-visible:outline-paper`}><Icon name="mail" /> {email}</a>
      <button type="button" onClick={copyEmail} className={`${pill} border ${rule} hover:bg-panel`}><Icon name="copy" size={16} /> Copy email</button>
    </div>
    <p className={`mt-3 min-h-5 text-sm ${muted}`} role="status">{copyStatus}</p>
  </>
  if (page === 'shelf') return <Shelf heading={shelfHeading} onOpen={openEntry} />
  const entries = page === 'projects' ? projects : notes
  return <ul className={page === 'projects' ? 'grid gap-2.5' : `divide-y divide-line border-y ${rule}`}>
    {entries.map((item, index) => <EntryRow key={item.title} item={item} index={page === 'projects' ? index : undefined} onOpen={openEntry} />)}
  </ul>
}

function Home() {
  return <>
    <section id="about" aria-labelledby="intro-title" className={`grid gap-4 border-b ${rule} py-11 sm:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] sm:gap-8 sm:py-[4.25rem]`}>
      <div>
        <h1 id="intro-title" className="text-[clamp(1.75rem,5vw,2.125rem)] leading-tight font-medium tracking-[-0.04em]">Shivam Kumar</h1>
        <div className="mt-0.5 flex items-end gap-1 pl-4 text-ink-note">
          <p className="-rotate-5 pb-1 font-handwritten text-[1.75rem] leading-none">hey, that’s me!</p>
          <svg aria-hidden="true" className="h-10 w-12 shrink-0" viewBox="0 0 52 44" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 38c14 2 33-4 37-14 3-8-7-11-11-5-4 8 13 12 17 2C51 11 35 6 21 6" />
            <path d="M27 2l-7 4 6 6" />
          </svg>
        </div>
      </div>
      <p className={`max-w-prose text-base leading-relaxed sm:pt-1 ${muted}`}>{bio}</p>
    </section>
    {homeSections.map((page, index) => <section key={page} id={page} className={page === 'connect' ? 'py-12 sm:py-16' : section}>
      <SectionTitle number={String(index + 1).padStart(2, '0')} label={page === 'shelf' ? 'Shelf / My reads' : pages[page].label} page={page} />
      <SectionContent page={page} />
    </section>)}
  </>
}

function DetailPage({ page }: { page?: Page }) {
  const note = page && marginNotes[page]
  return <section className="pt-8 pb-14 sm:pt-11 sm:pb-20" aria-labelledby="page-title">
    <Link to="/" className={`mb-5 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm ${muted} hover:text-paper`}>
      <span aria-hidden="true">←</span> Back to home
    </Link>
    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
      <h1 id="page-title" className="text-[clamp(1.75rem,6vw,2.5rem)] leading-tight font-medium tracking-[-0.05em]">{page === 'projects' ? <SketchedUnderline>{pages[page].title}</SketchedUnderline> : page ? pages[page].title : 'Page not found'}</h1>
      {note && <MarginNote>{note}</MarginNote>}
    </div>
    {page ? <SectionContent page={page} shelfHeading="h2" /> : <p className={muted}>This page doesn’t exist. Pick a section above or head back home.</p>}
  </section>
}

function SiteLayout() {
  const pathname = useLocation().pathname.replace(/\/+$/, '') || '/'
  const [entry, setEntry] = useState<Entry | null>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const main = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)

  useEffect(() => {
    const page = (Object.keys(pages) as Page[]).find(key => `/${key}` === pathname)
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

      <dialog ref={dialog} aria-labelledby="entry-title" onClose={() => { trigger.current?.focus(); setEntry(null) }} className={`m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border ${rule} bg-panel p-6 text-paper backdrop:bg-black/75 motion-safe:open:animate-glass-in sm:p-8`}>
        <form method="dialog" className="flex justify-end">
          <button type="submit" autoFocus aria-label="Close details" className="grid size-11 place-items-center rounded-md hover:bg-hover"><Icon name="close" /></button>
        </form>
        <p className={`${mono} mb-3 ${muted}`}>{entry?.meta}</p>
        <h2 id="entry-title" className="text-3xl leading-tight font-medium tracking-tight">{entry?.title}</h2>
        <p className="mt-4 text-base font-medium">{entry?.description}</p>
        <p className={`mt-3 text-base leading-relaxed ${muted}`}>{entry?.body}</p>
      </dialog>
      <ScrollRestoration />
    </div>
  )
}

const router = createBrowserRouter([{
  path: '/',
  Component: SiteLayout,
  children: [
    { index: true, Component: Home },
    ...(Object.keys(pages) as Page[]).map(page => ({ path: page, element: <DetailPage page={page} /> })),
    { path: '*', Component: DetailPage },
  ],
}], { basename: import.meta.env.BASE_URL })

export default function App() {
  return <RouterProvider router={router} />
}
