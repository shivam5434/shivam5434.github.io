import { Link } from 'react-router'
import { marginNotes } from '@/content/portfolio'
import { pages, type Page } from '@/routing/pages'
import SectionContent from '@/components/portfolio/SectionContent'
import { MarginNote, SketchedUnderline } from '@/components/portfolio/SectionHeading'
import { muted } from '@/components/ui/classes'

export default function DetailPage({ page }: { page?: Page }) {
  const note = page && marginNotes[page]
  return <section className="pt-8 pb-14 sm:pt-11 sm:pb-20" aria-labelledby="page-title">
    <Link to="/" className={`mb-5 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm ${muted} hover:text-paper`}>
      <span aria-hidden="true">←</span> Back to home
    </Link>
    <div className="mb-6 flex flex-col items-start gap-x-4 gap-y-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-2">
      <h1 id="page-title" className="text-[clamp(1.75rem,6vw,2.5rem)] leading-tight font-medium tracking-[-0.05em]">{page === 'projects' ? <SketchedUnderline>{pages[page].title}</SketchedUnderline> : page ? pages[page].title : 'Page not found'}</h1>
      {note && <MarginNote>{note}</MarginNote>}
    </div>
    {page ? <SectionContent page={page} shelfHeading="h2" /> : <p className={muted}>This page doesn’t exist. Pick a section above or head back home.</p>}
  </section>
}
