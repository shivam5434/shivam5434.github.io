import { pages, type Page } from '@/routing/pages'
import { mono, muted } from '@/components/ui/classes'

export function SketchedUnderline({ children }: { children: string }) {
  return <span className="relative inline-block max-w-full pb-2">
    {children}
    <svg aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-2 w-full text-ink-note" viewBox="0 0 180 10" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round">
      <path vectorEffect="non-scaling-stroke" d="M2 7C43 1 106-1 178 5M27 9c32-3 67-5 109-4" />
    </svg>
  </span>
}

export default function SectionTitle({ number, label, page }: { number: string; label: string; page: Page }) {
  const title = pages[page].title
  return <div className="mb-5">
    <p className={`${mono} ${muted} mb-2`}>{number} / {label}</p>
    <h2 className="text-[clamp(1.75rem,5vw,2.25rem)] leading-tight font-medium tracking-[-0.05em]">{page === 'projects' ? <SketchedUnderline>{title}</SketchedUnderline> : title}</h2>
  </div>
}
