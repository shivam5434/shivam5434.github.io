import { aboutParagraphs, email, experience, notes, projects } from '@/content/portfolio'
import type { Page } from '@/routing/pages'
import { usePortfolioActions } from '@/routing/portfolioActions'
import Icon from '@/components/ui/Icon'
import { mono, muted, rule, springPress } from '@/components/ui/classes'
import EntryRow from './EntryRow'
import Shelf from './Shelf'
import SocialLinks from './SocialLinks'
import sync from '@/content/sync.json'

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
    <p className={`mb-1 max-w-[520px] text-base leading-relaxed ${muted}`}>If you’re working on something interesting, have a book to recommend, or just want to say hello, drop me a line.</p>
    <div className="flex flex-wrap items-center gap-x-1">
      <a href={`mailto:${email}`} className="inline-flex min-h-11 max-w-full items-center rounded-sm text-sm font-medium break-all text-honey underline underline-offset-4 hover:text-paper">{email}</a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address" className={`inline-grid size-11 place-items-center rounded-sm text-muted hover:text-honey ${springPress}`}><Icon name="copy" size={16} /></button>
    </div>
    <p className={`mb-1 text-sm ${muted} empty:sr-only`} role="status">{copyStatus}</p>
    <SocialLinks />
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
