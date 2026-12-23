import { homeBio } from '@/content/portfolio'
import { homeSections, pages } from '@/routing/pages'
import SectionContent from '@/components/portfolio/SectionContent'
import SectionTitle, { SketchedUnderline } from '@/components/portfolio/SectionHeading'
import ShelfPreview from '@/components/portfolio/ShelfPreview'
import SocialLinks from '@/components/portfolio/SocialLinks'
import { handwritten, muted, rule } from '@/components/ui/classes'

const section = `border-b ${rule} py-9 sm:py-11`

export default function Home() {
  return <>
    <section id="about" aria-labelledby="intro-title" className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 py-7 sm:mt-9 sm:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] sm:gap-8 sm:py-10">
      <div className="min-w-0">
        <h1 id="intro-title" className="text-[clamp(1.75rem,5vw,2.125rem)] leading-tight font-medium tracking-[-0.04em]"><SketchedUnderline>Shivam Kumar</SketchedUnderline></h1>
        <div className="mt-1.5 flex items-center gap-1 pl-2 text-ink-note sm:pl-4">
          <p className={`${handwritten} rotate-0 text-[clamp(1.25rem,5.8vw,1.75rem)] sm:-rotate-5`}>hey, that’s me!</p>
          <svg aria-hidden="true" className="h-auto w-[clamp(1.75rem,8.5vw,3rem)] shrink-0" viewBox="0 0 52 44" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 38c14 2 33-4 37-14 3-8-7-11-11-5-4 8 13 12 17 2C51 11 35 6 21 6" />
            <path d="M27 2l-7 4 6 6" />
          </svg>
        </div>
      </div>
      <div className="min-w-0 space-y-2 sm:pt-1">
        <p className={`max-w-prose text-base leading-relaxed ${muted}`}>{homeBio}</p>
        <SocialLinks />
      </div>
    </section>
    {homeSections.map((page, index) => <section key={page} id={page} className={page === 'connect' ? 'py-12 sm:py-16' : section}>
      <SectionTitle number={String(index + 1).padStart(2, '0')} label={page === 'shelf' ? 'Shelf / My reads' : pages[page].label} page={page} />
      {page === 'shelf' ? <ShelfPreview /> : <SectionContent page={page} />}
    </section>)}
  </>
}
