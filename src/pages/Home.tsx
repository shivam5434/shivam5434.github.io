import { bio } from '@/content/portfolio'
import { homeSections, pages } from '@/routing/pages'
import SectionContent from '@/components/portfolio/SectionContent'
import SectionTitle from '@/components/portfolio/SectionHeading'
import { muted, rule } from '@/components/ui/classes'

const section = `border-b ${rule} py-9 sm:py-11`

export default function Home() {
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
