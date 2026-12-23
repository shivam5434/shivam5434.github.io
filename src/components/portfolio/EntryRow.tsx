import type { Entry } from '@/content/portfolio'
import type { PortfolioActions } from '@/routing/portfolioActions'
import Icon from '@/components/ui/Icon'
import { glassSurface, mono, muted } from '@/components/ui/classes'

export default function EntryRow({ item, index, categoryOnly = false, onOpen }: { item: Entry; index?: number; categoryOnly?: boolean; onOpen: PortfolioActions['openEntry'] }) {
  return <li className={index === undefined ? '' : `${glassSurface} overflow-hidden rounded-lg`}>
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
