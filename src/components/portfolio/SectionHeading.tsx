import { marginNotes } from '@/content/portfolio'
import { pages, type Page } from '@/routing/pages'
import { handwritten, mono, muted } from '@/components/ui/classes'

export function MarginNote({ children }: { children: string }) {
  return <span className="inline-flex max-w-full min-w-0 items-center gap-1.5 text-ink-note sm:gap-2">
    <svg aria-hidden="true" className="h-auto w-[clamp(1.375rem,7vw,2.25rem)] shrink-0" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M35 6C26 15 13 19 4 12m6-3-7 2 3 7" />
    </svg>
    <span className={`${handwritten} text-[clamp(1.1875rem,5.25vw,1.65rem)] sm:-rotate-3`}>{children}</span>
  </span>
}

export function SketchedUnderline({ children }: { children: string }) {
  return <span className="relative inline-block max-w-full pb-2">
    {children}
    <svg aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-2 w-full text-ink-note" viewBox="0 0 180 10" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round">
      <path vectorEffect="non-scaling-stroke" d="M2 7C43 1 106-1 178 5M27 9c32-3 67-5 109-4" />
    </svg>
  </span>
}

export default function SectionTitle({ number, label, page }: { number: string; label: string; page: Page }) {
  const note = marginNotes[page]
  const title = pages[page].title
  return <div className="mb-5">
    <p className={`${mono} ${muted} mb-2`}>{number} / {label}</p>
    <div className="flex flex-col items-start gap-x-4 gap-y-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-2">
      <h2 className="text-[clamp(1.75rem,5vw,2.25rem)] leading-tight font-medium tracking-[-0.05em]">{page === 'projects' ? <SketchedUnderline>{title}</SketchedUnderline> : title}</h2>
      {note && <MarginNote>{note}</MarginNote>}
    </div>
  </div>
}
