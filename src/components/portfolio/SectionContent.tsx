import { useId } from 'react'
import { bio, email, experience, notes, projects, shelfGroups } from '@/content/portfolio'
import type { Page } from '@/routing/pages'
import { usePortfolioActions, type PortfolioActions } from '@/routing/portfolioActions'
import Icon from '@/components/ui/Icon'
import { mono, muted, rule, springPress } from '@/components/ui/classes'
import EntryRow from './EntryRow'

const pill = `inline-flex min-h-11 items-center gap-2 rounded-md px-3.5 text-sm ${springPress}`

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

export default function SectionContent({ page, shelfHeading = 'h3' }: { page: Page; shelfHeading?: 'h2' | 'h3' }) {
  const { openEntry, copyEmail, copyStatus } = usePortfolioActions()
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
