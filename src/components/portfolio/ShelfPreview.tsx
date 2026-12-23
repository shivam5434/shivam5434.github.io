import { Link } from 'react-router'
import { books } from '@/content/portfolio'
import { usePortfolioActions } from '@/routing/portfolioActions'
import Icon from '@/components/ui/Icon'

const homeBooks = books.slice(0, 4)

export default function ShelfPreview() {
  const { openEntry } = usePortfolioActions()

  return (
    <>
      {homeBooks.length ? (
        <ul aria-label="Books on the shelf">
          {homeBooks.map((item, index) => (
            <li key={`${item.title}-${index}`}>
              <button
                type="button"
                onClick={event => openEntry(item, event.currentTarget)}
                className="flex min-h-11 w-full items-center justify-between gap-3 rounded-sm py-2 text-left text-sm text-paper transition-colors hover:text-honey"
              >
                <span className="min-w-0 wrap-break-word font-medium">{item.title}</span>
                {item.progress != null && (
                  <span className="flex w-[clamp(4.75rem,24vw,8rem)] shrink-0 items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-hover">
                      <span className="block h-full bg-honey" style={{ width: `${item.progress}%` }} />
                    </span>
                    <span className="text-muted tabular-nums">{item.progress}%<span className="sr-only"> read</span></span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">No books listed yet.</p>
      )}
      <Link to="/shelf" className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-honey hover:text-paper">
        <span>View all<span className="sr-only"> shelf entries</span></span>
        <Icon name="up" size={14} />
      </Link>
    </>
  )
}
