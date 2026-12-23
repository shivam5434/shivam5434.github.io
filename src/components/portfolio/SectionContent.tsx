import { aboutParagraphs, email, experience, notes, projects } from '@/content/portfolio'
import type { Page } from '@/routing/pages'
import { usePortfolioActions } from '@/routing/portfolioActions'
import Icon from '@/components/ui/Icon'
import { mono, muted, rule, springPress } from '@/components/ui/classes'
import EntryRow from './EntryRow'
import Shelf from './Shelf'
import sync from '@/content/sync.json'

const pill = `inline-flex min-h-11 items-center gap-2 rounded-md px-3.5 text-sm ${springPress}`

export default function SectionContent({ page }: { page: Page }) {
  const { openEntry, copyEmail, copyStatus } = usePortfolioActions()
  if (page === 'about') return <div className={`max-w-prose space-y-3 text-base leading-relaxed ${muted}`}>
    {aboutParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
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
  if (page === 'shelf') return <>
  <p className={`mb-5 text-[12px] leading-5 ${muted}`}>
    Last synced from Obsidian on{' '}
    <time style={{ fontFamily: "Pacifico" }} dateTime={sync.syncedAt}>
      {new Date(sync.syncedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })} IST
    </time>
  </p>
  <Shelf onOpen={openEntry} />
</>
  const entries = page === 'projects' ? projects : notes
  return <ul className={page === 'projects' ? 'grid gap-2.5' : `divide-y divide-line border-y ${rule}`}>
    {entries.map((item, index) => <EntryRow key={item.title} item={item} index={page === 'projects' ? index : undefined} onOpen={openEntry} />)}
  </ul>
}
