import { Link } from 'react-router'
import { pages, type Page } from '@/routing/pages'
import SectionContent from '@/components/portfolio/SectionContent'
import { SketchedUnderline } from '@/components/portfolio/SectionHeading'
import SocialLinks from '@/components/portfolio/SocialLinks'
import { muted } from '@/components/ui/classes'

export default function DetailPage({ page }: { page?: Page }) {
  return <section className="pt-8 pb-14 sm:pt-11 sm:pb-20" aria-labelledby="page-title">
    <Link to="/" className={`mb-5 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm ${muted} hover:text-paper`}>
      <span aria-hidden="true">←</span> Back to home
    </Link>
    <h1 id="page-title" className="mb-6 text-[clamp(1.75rem,6vw,2.5rem)] leading-tight font-medium tracking-[-0.05em]">{page ? <SketchedUnderline>{pages[page].title}</SketchedUnderline> : 'Page not found'}</h1>
    {page ? <SectionContent page={page} /> : <p className={muted}>This page doesn’t exist. Pick a section above or head back home.</p>}
    {page === 'connect' && <SocialLinks />}
  </section>
}
