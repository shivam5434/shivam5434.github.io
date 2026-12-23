import type { Entry } from '@/content/portfolio'
import type { PortfolioActions } from '@/routing/portfolioActions'
import { muted, rule } from '@/components/ui/classes'

export default function BookCard({ item, onOpen }: { item: Entry; onOpen: PortfolioActions['openEntry'] }) {
  return <li>
    <button type="button" onClick={event => onOpen(item, event.currentTarget)} className={`block w-full rounded-md border p-2 text-left hover:bg-hover ${rule}`}>
      {item.cover
        ? <img src={item.cover} alt={item.title} loading="lazy" className="aspect-[2/3] w-full rounded-sm object-cover" />
        : <span className="grid aspect-[2/3] place-items-center text-center text-sm">{item.title}</span>}
      {item.progress != null && <span className="mt-2 flex items-center gap-2">
        <span aria-hidden="true" className="h-1.5 flex-1 overflow-hidden rounded-full bg-hover">
          <span className="block h-full bg-honey" style={{ width: `${item.progress}%` }} />
        </span>
        <span className={`text-xs ${muted}`}>{item.progress}%</span>
      </span>}
    </button>
  </li>
}
